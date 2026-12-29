import { Injectable, UnauthorizedException, Res } from '@nestjs/common';
import { SignupDto } from './dto/signup.dto.js';
import { UsersService } from '../users/users.service.js';
import * as bcrypt from 'bcrypt'
import { LoginDto } from './dto/login.dto.js';
import { JwtService } from '@nestjs/jwt';
import { randomBytes, createHash, randomUUID } from 'node:crypto'
import { DatabaseService } from '../database/database.service.js';


@Injectable()
export class AuthorizationService {
    constructor(private readonly userService: UsersService, private readonly jwtService: JwtService, private readonly dbService: DatabaseService) { }



    async generateRefreshToken() {
        const rawToken = randomBytes(32).toString('hex')
        const hashedToken = await this.generateHash(rawToken)
        const expiresAt = new Date()
        expiresAt.setDate(expiresAt.getDate() + 7);
        return {
            rawToken,
            hashedToken,
            expiresAt
        }
    }
    async generateHash(rawToken: string) {
        return createHash('sha256').update(rawToken).digest('hex');
    }

    async generateAccessToken(userId: string, email: string) {
        const jwtPayload = { sub: userId, email: email }
        return await this.jwtService.signAsync(jwtPayload, { expiresIn: '1h' })
    }

    async register(signupDto: SignupDto) {
        const { name, email, password } = signupDto
        // hash using bcrypt
        const hashPassoword = await bcrypt.hash(password, 10)
        const userData = {
            name, email, passwordHash: hashPassoword
        }
        const user = await this.userService.create(userData)
        const { passwordHash: _, ...safeUser } = user
        const generateAccessTokenSignup = await this.generateAccessToken(user.id, user.email)
        return { userData: safeUser, accessToken: generateAccessTokenSignup }
    }

    async userLogin(loginDto: LoginDto) {
        const { email, password } = loginDto
        const user = await this.userService.findUserByEmail(email)
        if (!user) {
            throw new UnauthorizedException("Invalid credentials")
        }
        // compare hash
        const isValidUser = await bcrypt.compare(password, user.passwordHash)
        if (!isValidUser) {
            throw new UnauthorizedException("Invalid credentials")
        }
        // valid user case now JWT generation
        const accessToken = await this.generateAccessToken(user.id, user.email)
        const refreshToken = await this.generateRefreshToken()
        const familyId = randomUUID()
        const data = {
            tokenHash: refreshToken.hashedToken,
            roastlyUserId: user.id,
            expiresAt: refreshToken.expiresAt,
            familyId
        }
        await this.dbService.refreshToken.create({ data: data })
        return {
            userData: {
                username: user.name,
                userId: user.id,
                email: user.email
            },
            accessToken: accessToken,
            rawToken: refreshToken.rawToken,
            expiresAt: refreshToken.expiresAt
        }
    }
    async refresh(cookie: string) {
        if (!cookie) {
            throw new UnauthorizedException("Invalid credentials")
        }
        const hash = await this.generateHash(cookie)
        const validTokenRecord = await this.dbService.refreshToken.findUnique({ where: { tokenHash: hash } })
        if (!validTokenRecord) {
            throw new UnauthorizedException("Invalid credentials")
        }
        const nowDate = new Date()
        if (nowDate >= validTokenRecord.expiresAt) {
            throw new UnauthorizedException("Invalid credentials")
        }
        const user = await this.dbService.roastlyUser.findUnique({ where: { id: validTokenRecord.roastlyUserId } })
        if (!user) {
            throw new UnauthorizedException("Invalid credentials")
        }
        const newAccessToken = await this.generateAccessToken(user.id, user.email)

        // Token roation
        const generateNewRefreshToken = await this.generateRefreshToken();
        const data = {
            tokenHash: generateNewRefreshToken.hashedToken,
            roastlyUserId: user.id,
            expiresAt: generateNewRefreshToken.expiresAt,
            familyId: validTokenRecord.familyId
        }

        // Delete manny for conncurrency check
        const result = await this.dbService.$transaction(async (tx) => {
            const { count } = await tx.refreshToken.updateMany({ where: { id: validTokenRecord.id, revokedAt: null, expiresAt: { gt: new Date() } }, data: { revokedAt: new Date() } })
            if (count !== 1) {
                const existingToken = await tx.refreshToken.findUnique({ where: { id: validTokenRecord.id } })
                if (existingToken?.revokedAt) {
                    await tx.refreshToken.updateMany({ where: { familyId: existingToken.familyId, revokedAt: null }, data: { revokedAt: new Date() } })
                    return { reusedDetected: true }
                }
                return { reusedDetected: false }
            }
            await tx.refreshToken.create({ data: data })
            return { reusedDetected: false }
        })

        if (result.reusedDetected) {
            throw new UnauthorizedException("Invalid credentials")
        }

        return {
            userData: {
                username: user.name,
                userId: user.id,
                email: user.email
            },
            accessToken: newAccessToken,
            rawToken: generateNewRefreshToken.rawToken,
            expiresAt: generateNewRefreshToken.expiresAt
        }
    }

    async logout(cookie: string) {
        if (!cookie) {
            throw new UnauthorizedException("Invalid credentials")
        }
        const hash = await this.generateHash(cookie)
        await this.dbService.refreshToken.deleteMany({ where: { tokenHash: hash } })
        return {
            message: "Logged out successfully"
        }
    }
}

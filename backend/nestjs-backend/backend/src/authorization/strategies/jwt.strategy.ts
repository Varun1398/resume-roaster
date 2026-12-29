import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport'
import { ExtractJwt, Strategy } from 'passport-jwt';
import { UsersService } from '../../users/users.service.js';
import { ConfigService } from '@nestjs/config';

interface JwtPayload {
    sub: string
    email: string
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(private readonly userService: UsersService, private readonly configService: ConfigService) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: configService.getOrThrow('JWT_SECRET')
        })
    }
    async validate(payload: JwtPayload) {
        const { sub: id } = payload
        const user = await this.userService.findOne(id)
        if (!user) {
            throw new UnauthorizedException("Unauthorized")
        }

        return {
            userId: user.id, email: user.email, userName: user.name
        }
    }
}
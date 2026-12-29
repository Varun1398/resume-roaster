import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import { Prisma } from '@prisma/client';

@Injectable()
export class UsersService {
    constructor(private readonly dataBaseService: DatabaseService) { }

    async findAll(role?: 'INTERN' | 'ENGINEER' | 'ADMIN') {
        return await this.dataBaseService.roastlyUser.findMany()
    }
    async findOne(id: string) {
        const user = await this.dataBaseService.roastlyUser.findUnique({ where: { id } })
        if (!user) throw new NotFoundException('User not found')
        return user
    }
    async create(createUserDto: Prisma.RoastlyUserCreateInput) {
        try {
            return await this.dataBaseService.roastlyUser.create({data: createUserDto})
        } catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                if (error.code === "P2002") {
                    throw new ConflictException("Email already registered")
                }
            }
            throw error
        }
    }
    async update(id: string, updateUserDto: Prisma.RoastlyUserUpdateInput) {
        try {
            return await this.dataBaseService.roastlyUser.update({ where: { id: id }, data: updateUserDto })
        } catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                if (error.code === "P2025") {
                    throw new NotFoundException("User Not Found")
                }
            }
            throw error
        }
    }
    async delete(id: string) {
        try {
            return await this.dataBaseService.roastlyUser.delete({ where: { id } })

        } catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                if (error.code === "P2025") {
                    throw new NotFoundException("User Not Found")
                }
            }
            throw error
        }
    }
    async findUserByEmail(email: string){
        return await this.dataBaseService.roastlyUser.findUnique({where: {email}})
    }
}

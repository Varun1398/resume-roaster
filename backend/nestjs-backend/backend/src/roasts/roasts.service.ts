import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import { CreateRoastDto } from './dto/create-roast.dto.js';
import { Prisma } from '@prisma/client';

@Injectable()
export class RoastsService {
    constructor(private readonly dataBaseService: DatabaseService) { }
    async findAll(roastId: string) {
        return this.dataBaseService.roast.findMany({ where: { roastlyUserId: roastId } })
    }
    async create(userId: string, createRoastDto: CreateRoastDto) {
        const { ...roastData } = createRoastDto;

        try {
            return await this.dataBaseService.roast.create({
                data: { ...roastData, roastlyUser: { connect: { id: userId } } }
            })
        } catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                if (error.code === 'P2002') {
                    throw new ConflictException("resume already present")
                }
            }
            throw error
        }
    }
    async findOne(userId:string, roastId: string) {
        const roast = await this.dataBaseService.roast.findUnique({ where: { id: roastId, roastlyUserId: userId } })
        if (!roast) throw new NotFoundException("Roast not found")
        return roast
    }

    async findMany(userId: string) {
        const roast = await this.dataBaseService.roast.findMany({ where: { roastlyUserId: userId } })
        if (roast.length === 0) throw new NotFoundException("Either Roast or User not found")
        return roast
    }
}

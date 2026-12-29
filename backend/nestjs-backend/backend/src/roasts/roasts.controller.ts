import { Body, Controller, Get, Param, ParseUUIDPipe, Post, Request, UseGuards, ValidationPipe } from '@nestjs/common';
import { RoastsService } from './roasts.service.js';
import { CreateRoastDto } from './dto/create-roast.dto.js';
import { JwtAuthGuard } from '../authorization/guards/jwt-auth.guard.js';

@Controller('roasts')
export class RoastsController {
    constructor(private readonly roastService: RoastsService) { }
    @UseGuards(JwtAuthGuard)
    @Get()
    findAll(@Request() req: any) {
        return this.roastService.findAll(req.user.userId)
    }

    // Create roast
    @UseGuards(JwtAuthGuard)
    @Post()
    create(@Request() req: any, @Body(ValidationPipe) createRoastDto: CreateRoastDto) {
        return this.roastService.create(req.user.userId, createRoastDto)
    }


    @UseGuards(JwtAuthGuard)
    // Get multiple roast by userId
    @Get("/users/")
    findMany(@Request() req: any) {
        return this.roastService.findMany(req.user.userId)
    }
    // Get roast by Roast ID
    @UseGuards(JwtAuthGuard)
    @Get(':roastId')
    findOne(@Request() req: any, @Param('roastId', ParseUUIDPipe) roastId: string) {
        return this.roastService.findOne(req.user.userId, roastId)
    }
}

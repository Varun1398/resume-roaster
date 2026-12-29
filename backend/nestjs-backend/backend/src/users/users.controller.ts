import { Body, Controller, Delete, Get, Ip, Param, ParseIntPipe, ParseUUIDPipe, Patch, Post, Query, ValidationPipe } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { SkipThrottle, Throttle } from '@nestjs/throttler';
import { LoggerService } from '../logger/logger.service.js';

// TODO: Unccoment loggerService when implementing custom logger

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }
    // private readonly logger = new LoggerService(UsersController.name)

    @Get() //GET /users or /users?role=value
    findAll(@Ip() ip: string, @Query('role') role?: 'INTERN' | 'ENGINEER' | 'ADMIN') {
        // this.logger.log(`Request of all users\t${ip}`, UsersController.name)
        return this.usersService.findAll(role)
    }

    @Get(':id') //GET users/:id
    findOne(@Param('id', ParseUUIDPipe) id: string) {
        return this.usersService.findOne(id)
    }
    @Post() //POST /users
    create(@Body(ValidationPipe) createUserDto: CreateUserDto) {
        return this.usersService.create(createUserDto)
    }
    @Patch(':id') //PATCH users/:id
    update(@Param('id', ParseUUIDPipe) id: string, @Body(ValidationPipe) updateUserDto: UpdateUserDto) {
        return this.usersService.update(id, updateUserDto)
    }
    @Delete(':id') //DELETE users/:id
    delete(@Param('id', ParseUUIDPipe) id: string) {
        return this.usersService.delete(id)
    }
}

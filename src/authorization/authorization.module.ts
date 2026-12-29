import { Module } from '@nestjs/common';
import { AuthorizationController } from './authorization.controller.js';
import { AuthorizationService } from './authorization.service.js';
import { UsersModule } from '../users/users.module.js';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtStrategy } from './strategies/jwt.strategy.js';
import { PassportModule } from '@nestjs/passport';
import { DatabaseModule } from '../database/database.module.js';

@Module({
  imports: [UsersModule, PassportModule, DatabaseModule, JwtModule.registerAsync({
    inject: [ConfigService],
    useFactory: async (configService: ConfigService) => ({
      secret: configService.getOrThrow("JWT_SECRET"),
      signOptions: {
        expiresIn: '1h'
      }
    })
  })],
  controllers: [AuthorizationController],
  providers: [AuthorizationService, JwtStrategy]
})
export class AuthorizationModule { }

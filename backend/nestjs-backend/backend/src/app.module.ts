import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UsersModule } from './users/users.module.js';
import { DatabaseModule } from './database/database.module.js';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { LoggerModule } from './logger/logger.module.js';
import { RoastsModule } from './roasts/roasts.module.js';
import { AuthorizationModule } from './authorization/authorization.module.js';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [UsersModule, DatabaseModule, ThrottlerModule.forRoot([{
    name: 'short',
    ttl: 1000,
    limit: 3
  }, {
    name: 'long',
    ttl: 60000,
    limit: 100
  }]), LoggerModule, RoastsModule, AuthorizationModule, ConfigModule.forRoot({
    isGlobal: true
  })],
  controllers: [AppController],
  providers: [AppService, {
    provide: APP_GUARD,
    useClass: ThrottlerGuard,
  }],
})
export class AppModule { }

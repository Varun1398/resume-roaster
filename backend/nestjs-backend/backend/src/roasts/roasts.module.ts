import { Module } from '@nestjs/common';
import { RoastsController } from './roasts.controller.js';
import { RoastsService } from './roasts.service.js';
import { DatabaseService } from '../database/database.service.js';

@Module({
  controllers: [RoastsController],
  providers: [RoastsService, DatabaseService]
})
export class RoastsModule {}

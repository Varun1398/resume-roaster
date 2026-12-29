import { Test, TestingModule } from '@nestjs/testing';
import { RoastsController } from './roasts.controller.js';

describe('RoastsController', () => {
  let controller: RoastsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RoastsController],
    }).compile();

    controller = module.get<RoastsController>(RoastsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

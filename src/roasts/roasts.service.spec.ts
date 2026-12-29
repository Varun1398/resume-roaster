import { Test, TestingModule } from '@nestjs/testing';
import { RoastsService } from './roasts.service.js';

describe('RoastsService', () => {
  let service: RoastsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RoastsService],
    }).compile();

    service = module.get<RoastsService>(RoastsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

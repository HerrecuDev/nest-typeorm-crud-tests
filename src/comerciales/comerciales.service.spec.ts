import { Test, TestingModule } from '@nestjs/testing';
import { ComercialesService } from './comerciales.service';

describe('ComercialesService', () => {
  let service: ComercialesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ComercialesService],
    }).compile();

    service = module.get<ComercialesService>(ComercialesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

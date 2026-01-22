import { Test, TestingModule } from '@nestjs/testing';
import { ComercialesController } from './comerciales.controller';
import { ComercialesService } from './comerciales.service';

describe('ComercialesController', () => {
  let controller: ComercialesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ComercialesController],
      providers: [ComercialesService],
    }).compile();

    controller = module.get<ComercialesController>(ComercialesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

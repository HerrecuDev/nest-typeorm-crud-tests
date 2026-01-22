import { Module } from '@nestjs/common';
import { ComercialesService } from './comerciales.service';
import { ComercialesController } from './comerciales.controller';

@Module({
  controllers: [ComercialesController],
  providers: [ComercialesService],
})
export class ComercialesModule {}

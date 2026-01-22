import { PartialType } from '@nestjs/swagger';
import { CreateComercialeDto } from './create-comerciale.dto';

export class UpdateComercialeDto extends PartialType(CreateComercialeDto) {}

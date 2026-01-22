import { Injectable } from '@nestjs/common';
import { CreateComercialeDto } from './dto/create-comerciale.dto';
import { UpdateComercialeDto } from './dto/update-comerciale.dto';

@Injectable()
export class ComercialesService {
  create(createComercialeDto: CreateComercialeDto) {
    return 'This action adds a new comerciale';
  }

  findAll() {
    return `This action returns all comerciales`;
  }

  findOne(id: number) {
    return `This action returns a #${id} comerciale`;
  }

  update(id: number, updateComercialeDto: UpdateComercialeDto) {
    return `This action updates a #${id} comerciale`;
  }

  remove(id: number) {
    return `This action removes a #${id} comerciale`;
  }
}

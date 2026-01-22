import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ComercialesService } from './comerciales.service';
import { CreateComercialeDto } from './dto/create-comerciale.dto';
import { UpdateComercialeDto } from './dto/update-comerciale.dto';

@Controller('comerciales')
export class ComercialesController {
  constructor(private readonly comercialesService: ComercialesService) {}

  @Post()
  create(@Body() createComercialeDto: CreateComercialeDto) {
    return this.comercialesService.create(createComercialeDto);
  }

  @Get()
  findAll() {
    return this.comercialesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.comercialesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateComercialeDto: UpdateComercialeDto) {
    return this.comercialesService.update(+id, updateComercialeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.comercialesService.remove(+id);
  }
}

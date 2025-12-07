import { Controller, Post, Body, Get, Param, Put, Delete } from '@nestjs/common';
import { DisciplinaService } from './disciplina.service';
import { CreateDisciplinaDto } from './dto/create-disciplina.dto';
import { UpdateDisciplinaDto } from './dto/update-disciplina.dto';
import { ApiTags, ApiBody, ApiResponse, ApiParam } from '@nestjs/swagger';

@ApiTags('Disciplinas')
@Controller('disciplinas')
export class DisciplinaController {
  constructor(private service: DisciplinaService) {}

  @Post()
  @ApiBody({ type: CreateDisciplinaDto })
  @ApiResponse({ status: 201, description: 'Disciplina criada' })
  create(@Body() body: CreateDisciplinaDto) {
    return this.service.create(body);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiParam({ name: 'id', type: Number })
  findOne(@Param('id') id: string) {
    return this.service.findOne(Number(id));
  }

  @Put(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateDisciplinaDto })
  update(@Param('id') id: string, @Body() body: UpdateDisciplinaDto) {
    return this.service.update(Number(id), body);
  }

  @Delete(':id')
  @ApiParam({ name: 'id', type: Number })
  remove(@Param('id') id: string) {
    return this.service.remove(Number(id));
  }
}


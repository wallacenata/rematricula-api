import { Controller, Post, Body, Get, Param, Put, Delete } from '@nestjs/common';
import { CursoService } from './curso.service';
import { CreateCursoDto } from './dto/create-curso.dto';
import { UpdateCursoDto } from './dto/update-curso.dto';
import { ApiTags, ApiBody, ApiResponse, ApiParam } from '@nestjs/swagger';

@ApiTags('Cursos')
@Controller('cursos')
export class CursoController {
  constructor(private service: CursoService) {}

  @Post()
  @ApiBody({ type: CreateCursoDto })
  @ApiResponse({ status: 201, description: 'Curso criado' })
  create(@Body() body: CreateCursoDto) {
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
  @ApiBody({ type: UpdateCursoDto })
  update(@Param('id') id: string, @Body() body: UpdateCursoDto) {
    return this.service.update(Number(id), body);
  }

  @Delete(':id')
  @ApiParam({ name: 'id', type: Number })
  remove(@Param('id') id: string) {
    return this.service.remove(Number(id));
  }
}

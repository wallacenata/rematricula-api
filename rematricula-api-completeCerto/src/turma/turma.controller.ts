import { Controller, Post, Body, Get, Query, Param, Put, Delete } from '@nestjs/common';
import { TurmaService } from './turma.service';
import { CreateTurmaDto } from './dto/create-turma.dto';
import { UpdateTurmaDto } from './dto/update-turma.dto';
import { ApiTags, ApiBody, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';

@ApiTags('Turmas')
@Controller('turmas')
export class TurmaController {
  constructor(private service: TurmaService) {}

  @Post()
  @ApiBody({ type: CreateTurmaDto })
  @ApiResponse({ status: 201, description: 'Turma criada' })
  create(@Body() body: CreateTurmaDto) {
    return this.service.create(body);
  }

  @Get()
  @ApiQuery({ name: 'periodo', required: false })
  findAll(@Query('periodo') periodo: string) {
    return this.service.findAll(periodo);
  }

  @Get(':id')
  @ApiParam({ name: 'id', type: Number })
  findOne(@Param('id') id: string) {
    return this.service.findOne(Number(id));
  }

  @Put(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateTurmaDto })
  update(@Param('id') id: string, @Body() body: UpdateTurmaDto) {
    return this.service.update(Number(id), body);
  }

  @Delete(':id')
  @ApiParam({ name: 'id', type: Number })
  remove(@Param('id') id: string) {
    return this.service.remove(Number(id));
  }
}

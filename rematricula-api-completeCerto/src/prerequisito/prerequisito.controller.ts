import { Controller,Get,Post,Body,Param,Delete,Put,ParseIntPipe } from '@nestjs/common';

import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

import { PreRequisitoService } from './prerequisito.service';
import { CreatePreRequisitoDto } from './dto/create-prerequisito.dto';
import { UpdatePreRequisitoDto } from './dto/update-prerequisito.dto';

@ApiTags('prerequisitos')
@Controller('prerequisitos')
export class PreRequisitoController {
  constructor(private readonly prereqService: PreRequisitoService) {}

  // CREATE --------------------------------------
  @Post()
  @ApiOperation({ summary: 'Criar um pré-requisito' })
  @ApiResponse({ status: 201, description: 'Pré-requisito criado com sucesso.' })
  create(@Body() dto: CreatePreRequisitoDto) {
    return this.prereqService.create(dto);
  }

  // FIND ALL -------------------------------------
  @Get()
  @ApiOperation({ summary: 'Listar todos os pré-requisitos' })
  findAll() {
    return this.prereqService.findAll();
  }

  // FIND ONE -------------------------------------
  @Get(':id')
  @ApiOperation({ summary: 'Buscar um pré-requisito pelo ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.prereqService.findOne(id);
  }

  // UPDATE ----------------------------------------
  @Put(':id')
  @ApiOperation({ summary: 'Atualizar um pré-requisito' })
  update(
    @Param('id', ParseIntPipe) id: number, 
    @Body() dto: UpdatePreRequisitoDto
  ) {
    return this.prereqService.update(id, dto);
  }

  // DELETE ----------------------------------------
  @Delete(':id')
  @ApiOperation({ summary: 'Remover um pré-requisito' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.prereqService.remove(id);
  }
}

import { Controller, Post, Body, Get, UseGuards, Req, Delete, Param } from '@nestjs/common';
import { AlunoService } from './aluno.service';
import { CreateAlunoDto } from './dto/create-aluno.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ApiTags, ApiResponse, ApiBearerAuth, ApiBody, ApiParam } from '@nestjs/swagger';

@ApiTags('Alunos')
@Controller('alunos')
export class AlunoController {
  constructor(private service: AlunoService) {}

  @Post()
  @ApiBody({ type: CreateAlunoDto })
  @ApiResponse({ status: 201, description: 'Aluno criado' })
  create(@Body() dto: CreateAlunoDto) {
    return this.service.create(dto);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiResponse({ status: 200, description: 'Dados do aluno autenticado' })
  async me(@Req() req: any) {
    const user = req.user;
    return this.service.findOne(user.id);
  }

  @Get()
  @ApiResponse({ status: 200, description: 'Lista de alunos' })
  findAll() {
    return this.service.findAll();
  }

  // ➕ NOVO DELETE
  @Delete(':id')
  @ApiParam({ name: 'id', required: true, description: 'ID do aluno' })
  @ApiResponse({ status: 200, description: 'Aluno removido com sucesso' })
  @ApiResponse({ status: 404, description: 'Aluno não encontrado' })
  delete(@Param('id') id: number) {
    return this.service.delete(id);
  }
}

import { Controller, Post, Body, UseGuards, Req, Get, Patch, Param, ParseIntPipe } from '@nestjs/common';
import { MatriculaService } from './matricula.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateMatriculaDto } from './dto/create-matricula.dto';
import { ApiTags, ApiBearerAuth, ApiBody, ApiResponse } from '@nestjs/swagger';
import { UpdateSituacaoMatriculaDto } from './dto/update-situacao-matricula.dto';

@ApiTags('Matrículas')
@Controller('matriculas')
export class MatriculaController {
  constructor(private service: MatriculaService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiBody({ type: CreateMatriculaDto })
  @ApiResponse({ status: 201, description: 'Matriculado' })
  async matricular(@Req() req: any, @Body() body: CreateMatriculaDto) {
    const user = req.user;
    return this.service.matricular(user.id, body.turmaId);
  }

   @Patch(':turmaId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiBody({ type: UpdateSituacaoMatriculaDto })
  @ApiResponse({ status: 200, description: 'Matriculado' })
  async atualizarSituacaoMatricula(@Req() req: any,@Param('turmaId',ParseIntPipe) turmaId:number, @Body() body: UpdateSituacaoMatriculaDto) {
    const user = req.user;
    return this.service.atualizaMatriculaDisciplina(user.id, turmaId, body.situacao);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiResponse({ status: 200, description: 'Minhas matrículas' })
  async minhas(@Req() req: any) {
    const user = req.user;
    return this.service.listPorAluno(user.id);
  }
}

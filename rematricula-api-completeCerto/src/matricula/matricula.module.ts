import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MatriculaAluno } from './matricula.entity';
import { MatriculaService } from './matricula.service';
import { MatriculaController } from './matricula.controller';
import { Aluno } from '../aluno/aluno.entity';
import { Turma } from '../turma/turma.entity';
import { PreRequisito } from '../prerequisito/prerequisito.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MatriculaAluno, Aluno, Turma, PreRequisito])],
  providers: [MatriculaService],
  controllers: [MatriculaController],
})
export class MatriculaModule {}

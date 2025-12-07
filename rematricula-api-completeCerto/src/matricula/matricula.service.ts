import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MatriculaAluno } from './matricula.entity';
import { Aluno } from '../aluno/aluno.entity';
import { Turma } from '../turma/turma.entity';
import { PreRequisito } from '../prerequisito/prerequisito.entity';
import { SituacaoMatricula } from './enum/situacao-matricula.enum';

@Injectable()
export class MatriculaService {
  constructor(
    @InjectRepository(MatriculaAluno)
    private repo: Repository<MatriculaAluno>,
    @InjectRepository(Aluno)
    private alunoRepo: Repository<Aluno>,
    @InjectRepository(Turma)
    private turmaRepo: Repository<Turma>,
    @InjectRepository(PreRequisito)
    private preRepo: Repository<PreRequisito>,
  ) {}

  async atualizaMatriculaDisciplina(alunoId: number,turmaId:number, situacao: SituacaoMatricula) {
     
     const matricula = await this.repo.findOne({ where: { turma: {id:turmaId}, aluno:{id:alunoId} } });

     if(!matricula) throw new BadRequestException('Aluno não matriculado.');

     matricula.situacao = situacao;

     await this.repo.save(matricula)
  }

  async matricular(alunoId: number, turmaId: number) {
    const aluno = await this.alunoRepo.findOne({ where: { id: alunoId } });
    const turma = await this.turmaRepo.findOne({ where: { id: turmaId } });
    if (!aluno || !turma) throw new BadRequestException('Aluno ou turma inválidos');

    // buscar prerequisitos da disciplina da turma
    const prereqs = await this.preRepo.find({ where: { disciplina: { id: turma.disciplina.id } } });

    const faltantes = [];

    for (const p of prereqs) {
      const requisitoId = p.disciplinaRequisito.id;
      const teve = await this.repo.findOne({
        where: {
          aluno: { id: aluno.id },
          turma: { disciplina: { id: requisitoId } },
          situacao: SituacaoMatricula.APROVADO,
        },
        relations: ['turma', 'turma.disciplina'],
      });
      if (!teve) faltantes.push(p.disciplinaRequisito);
    }

    if (faltantes.length) {
      throw new BadRequestException({ message: 'Pré-requisitos não atendidos', faltantes });
    }

    const m = this.repo.create({ aluno, turma, situacao: SituacaoMatricula.MATRICULADO });
    return this.repo.save(m);
  }

  async listPorAluno(alunoId: number) {
    return this.repo.find({ where: { aluno: { id: alunoId } } });
  }
}

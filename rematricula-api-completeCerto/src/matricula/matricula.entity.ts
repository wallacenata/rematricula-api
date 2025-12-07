import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Aluno } from '../aluno/aluno.entity';
import { Turma } from '../turma/turma.entity';

@Entity()
export class MatriculaAluno {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Aluno, (a) => a.matriculas, { eager: true })
  aluno: Aluno;

  @ManyToOne(() => Turma, { eager: true })
  turma: Turma;

  @Column()
  situacao: string;

  @CreateDateColumn()
  dataMatricula: Date;
}

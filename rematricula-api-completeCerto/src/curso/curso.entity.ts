import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Disciplina } from '../disciplina/disciplina.entity';
import { Aluno } from '../aluno/aluno.entity';

@Entity()
export class Curso {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nome: string;

  @Column()
  sigla: string;

  @OneToMany(() => Disciplina, (d) => d.curso)
  disciplinas: Disciplina[];

  @OneToMany(() => Aluno, (a) => a.curso)
  alunos: Aluno[];
}

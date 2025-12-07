import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Disciplina } from '../disciplina/disciplina.entity';

@Entity()
export class Turma {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Disciplina, (d) => d.turmas, { eager: true })
  disciplina: Disciplina;

  @Column()
  professor: string;

  @Column()
  horario: string;

  @Column()
  periodoLetivo: string;
}

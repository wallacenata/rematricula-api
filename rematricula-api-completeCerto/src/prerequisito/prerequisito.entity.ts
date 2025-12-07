import { Entity, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Disciplina } from '../disciplina/disciplina.entity';

@Entity()
export class PreRequisito {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Disciplina, (d) => d.prerequisitos, { eager: true })
  disciplina: Disciplina;

  @ManyToOne(() => Disciplina, { eager: true })
  disciplinaRequisito: Disciplina;
}

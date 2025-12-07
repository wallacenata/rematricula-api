import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Curso } from '../curso/curso.entity';
import { MatriculaAluno } from '../matricula/matricula.entity';
import { Exclude } from 'class-transformer';

@Entity()
export class Aluno {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nome: string;

  @Column({ unique: true })
  matricula: string;

  @Column({ unique: true })
  email: string;

  @Exclude()
  @Column()
  senha: string; // hashed

  @ManyToOne(() => Curso, (curso) => curso.alunos, { eager: true })
  curso: Curso;

  @OneToMany(() => MatriculaAluno, (m) => m.aluno)
  matriculas: MatriculaAluno[];
}

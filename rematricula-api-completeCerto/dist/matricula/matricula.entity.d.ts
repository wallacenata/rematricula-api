import { Aluno } from '../aluno/aluno.entity';
import { Turma } from '../turma/turma.entity';
export declare class MatriculaAluno {
    id: number;
    aluno: Aluno;
    turma: Turma;
    situacao: string;
    dataMatricula: Date;
}

import { Disciplina } from '../disciplina/disciplina.entity';
import { Aluno } from '../aluno/aluno.entity';
export declare class Curso {
    id: number;
    nome: string;
    sigla: string;
    disciplinas: Disciplina[];
    alunos: Aluno[];
}

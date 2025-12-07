import { Curso } from '../curso/curso.entity';
import { MatriculaAluno } from '../matricula/matricula.entity';
export declare class Aluno {
    id: number;
    nome: string;
    matricula: string;
    email: string;
    senha: string;
    curso: Curso;
    matriculas: MatriculaAluno[];
}

import { Curso } from '../curso/curso.entity';
import { PreRequisito } from '../prerequisito/prerequisito.entity';
import { Turma } from '../turma/turma.entity';
export declare class Disciplina {
    id: number;
    codigo: string;
    nome: string;
    cargaHoraria: number;
    curso: Curso;
    prerequisitos: PreRequisito[];
    turmas: Turma[];
}

import { Disciplina } from '../disciplina/disciplina.entity';
export declare class Turma {
    id: number;
    disciplina: Disciplina;
    professor: string;
    horario: string;
    periodoLetivo: string;
}

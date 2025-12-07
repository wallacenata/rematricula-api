import { Repository } from 'typeorm';
import { Turma } from './turma.entity';
import { Disciplina } from '../disciplina/disciplina.entity';
export declare class TurmaService {
    private repo;
    private discRepo;
    constructor(repo: Repository<Turma>, discRepo: Repository<Disciplina>);
    create(dto: any): Promise<Turma>;
    findAll(periodo?: string): Promise<Turma[]>;
    findOne(id: number): Promise<Turma>;
    update(id: number, dto: any): Promise<Turma>;
    remove(id: number): Promise<Turma>;
}

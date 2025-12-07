import { Repository } from 'typeorm';
import { Disciplina } from './disciplina.entity';
import { Curso } from '../curso/curso.entity';
export declare class DisciplinaService {
    private repo;
    private cursoRepo;
    constructor(repo: Repository<Disciplina>, cursoRepo: Repository<Curso>);
    create(dto: any): Promise<Disciplina>;
    findAll(): Promise<Disciplina[]>;
    findOne(id: number): Promise<Disciplina>;
    update(id: number, dto: any): Promise<Disciplina>;
    remove(id: number): Promise<Disciplina>;
}

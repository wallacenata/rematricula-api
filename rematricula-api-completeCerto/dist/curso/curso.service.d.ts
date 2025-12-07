import { Repository } from 'typeorm';
import { Curso } from './curso.entity';
export declare class CursoService {
    private repo;
    constructor(repo: Repository<Curso>);
    create(dto: Partial<Curso>): Promise<Curso>;
    findAll(): Promise<Curso[]>;
    findOne(id: number): Promise<Curso>;
    update(id: number, dto: Partial<Curso>): Promise<Curso>;
    remove(id: number): Promise<Curso>;
}

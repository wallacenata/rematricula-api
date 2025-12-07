import { CursoService } from './curso.service';
import { CreateCursoDto } from './dto/create-curso.dto';
import { UpdateCursoDto } from './dto/update-curso.dto';
export declare class CursoController {
    private service;
    constructor(service: CursoService);
    create(body: CreateCursoDto): Promise<import("./curso.entity").Curso>;
    findAll(): Promise<import("./curso.entity").Curso[]>;
    findOne(id: string): Promise<import("./curso.entity").Curso>;
    update(id: string, body: UpdateCursoDto): Promise<import("./curso.entity").Curso>;
    remove(id: string): Promise<import("./curso.entity").Curso>;
}

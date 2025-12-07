import { DisciplinaService } from './disciplina.service';
import { CreateDisciplinaDto } from './dto/create-disciplina.dto';
import { UpdateDisciplinaDto } from './dto/update-disciplina.dto';
export declare class DisciplinaController {
    private service;
    constructor(service: DisciplinaService);
    create(body: CreateDisciplinaDto): Promise<import("./disciplina.entity").Disciplina>;
    findAll(): Promise<import("./disciplina.entity").Disciplina[]>;
    findOne(id: string): Promise<import("./disciplina.entity").Disciplina>;
    update(id: string, body: UpdateDisciplinaDto): Promise<import("./disciplina.entity").Disciplina>;
    remove(id: string): Promise<import("./disciplina.entity").Disciplina>;
}

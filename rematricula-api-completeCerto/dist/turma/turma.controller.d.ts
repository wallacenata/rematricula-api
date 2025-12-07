import { TurmaService } from './turma.service';
import { CreateTurmaDto } from './dto/create-turma.dto';
import { UpdateTurmaDto } from './dto/update-turma.dto';
export declare class TurmaController {
    private service;
    constructor(service: TurmaService);
    create(body: CreateTurmaDto): Promise<import("./turma.entity").Turma>;
    findAll(periodo: string): Promise<import("./turma.entity").Turma[]>;
    findOne(id: string): Promise<import("./turma.entity").Turma>;
    update(id: string, body: UpdateTurmaDto): Promise<import("./turma.entity").Turma>;
    remove(id: string): Promise<import("./turma.entity").Turma>;
}

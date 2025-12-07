import { AlunoService } from './aluno.service';
import { CreateAlunoDto } from './dto/create-aluno.dto';
export declare class AlunoController {
    private service;
    constructor(service: AlunoService);
    create(dto: CreateAlunoDto): Promise<import("./aluno.entity").Aluno>;
    me(req: any): Promise<import("./aluno.entity").Aluno>;
    findAll(): Promise<import("./aluno.entity").Aluno[]>;
    delete(id: number): Promise<{
        message: string;
    }>;
}

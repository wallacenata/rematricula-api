import { MatriculaService } from './matricula.service';
import { CreateMatriculaDto } from './dto/create-matricula.dto';
import { UpdateSituacaoMatriculaDto } from './dto/update-situacao-matricula.dto';
export declare class MatriculaController {
    private service;
    constructor(service: MatriculaService);
    matricular(req: any, body: CreateMatriculaDto): Promise<import("./matricula.entity").MatriculaAluno>;
    atualizarSituacaoMatricula(req: any, turmaId: number, body: UpdateSituacaoMatriculaDto): Promise<void>;
    minhas(req: any): Promise<import("./matricula.entity").MatriculaAluno[]>;
}

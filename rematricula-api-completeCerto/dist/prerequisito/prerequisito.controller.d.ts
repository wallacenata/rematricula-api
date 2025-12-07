import { PreRequisitoService } from './prerequisito.service';
import { CreatePreRequisitoDto } from './dto/create-prerequisito.dto';
import { UpdatePreRequisitoDto } from './dto/update-prerequisito.dto';
export declare class PreRequisitoController {
    private readonly prereqService;
    constructor(prereqService: PreRequisitoService);
    create(dto: CreatePreRequisitoDto): Promise<import("./prerequisito.entity").PreRequisito>;
    findAll(): Promise<import("./prerequisito.entity").PreRequisito[]>;
    findOne(id: number): Promise<import("./prerequisito.entity").PreRequisito>;
    update(id: number, dto: UpdatePreRequisitoDto): Promise<import("./prerequisito.entity").PreRequisito>;
    remove(id: number): Promise<{
        message: string;
    }>;
}

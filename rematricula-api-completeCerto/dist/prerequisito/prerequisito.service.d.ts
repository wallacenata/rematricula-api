import { Repository } from 'typeorm';
import { PreRequisito } from './prerequisito.entity';
import { Disciplina } from '../disciplina/disciplina.entity';
import { CreatePreRequisitoDto } from './dto/create-prerequisito.dto';
import { UpdatePreRequisitoDto } from './dto/update-prerequisito.dto';
export declare class PreRequisitoService {
    private prereqRepo;
    private disciplinaRepo;
    constructor(prereqRepo: Repository<PreRequisito>, disciplinaRepo: Repository<Disciplina>);
    create(dto: CreatePreRequisitoDto): Promise<PreRequisito>;
    findAll(): Promise<PreRequisito[]>;
    findOne(id: number): Promise<PreRequisito>;
    update(id: number, dto: UpdatePreRequisitoDto): Promise<PreRequisito>;
    remove(id: number): Promise<{
        message: string;
    }>;
}

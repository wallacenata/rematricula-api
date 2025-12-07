import { Repository } from 'typeorm';
import { Aluno } from './aluno.entity';
import { CreateAlunoDto } from './dto/create-aluno.dto';
import { Curso } from '../curso/curso.entity';
import { MailService } from '../mail/mail.service';
export declare class AlunoService {
    private repo;
    private cursoRepo;
    private mailService;
    constructor(repo: Repository<Aluno>, cursoRepo: Repository<Curso>, mailService: MailService);
    delete(id: number): Promise<{
        message: string;
    }>;
    create(dto: CreateAlunoDto): Promise<Aluno>;
    findAll(): Promise<Aluno[]>;
    findOne(id: number): Promise<Aluno>;
    findByEmail(email: string): Promise<Aluno>;
}

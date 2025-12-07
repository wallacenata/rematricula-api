import { Repository } from 'typeorm';
import { Aluno } from '../aluno/aluno.entity';
import { JwtService } from '@nestjs/jwt';
export declare class AuthService {
    private alunosRepo;
    private jwtService;
    constructor(alunosRepo: Repository<Aluno>, jwtService: JwtService);
    validateAluno(email: string, senha: string): Promise<Aluno | null>;
    login(aluno: Aluno): Promise<{
        accessToken: string;
    }>;
}

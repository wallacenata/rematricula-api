import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Aluno } from '../aluno/aluno.entity';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Aluno)
    private alunosRepo: Repository<Aluno>,
    private jwtService: JwtService,
  ) {}

  async validateAluno(email: string, senha: string): Promise<Aluno | null> {
    const aluno = await this.alunosRepo.findOne({ where: { email } });
    if (!aluno) return null;
    const match = await bcrypt.compare(senha, aluno.senha);
    if (match) return aluno;
    return null;
  }

  async login(aluno: Aluno) {
    const payload = { sub: aluno.id, email: aluno.email };
    return { accessToken: this.jwtService.sign(payload) };
  }
}

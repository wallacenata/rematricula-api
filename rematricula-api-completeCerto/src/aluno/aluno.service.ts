import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Aluno } from './aluno.entity';
import { CreateAlunoDto } from './dto/create-aluno.dto';
import * as bcrypt from 'bcrypt';
import { Curso } from '../curso/curso.entity';
import { MailService } from '../mail/mail.service';  // <-- IMPORTADO

@Injectable()
export class AlunoService {
  constructor(
    @InjectRepository(Aluno)
    private repo: Repository<Aluno>,

    @InjectRepository(Curso)
    private cursoRepo: Repository<Curso>,

    private mailService: MailService,  // <-- INJETADO
  ) {}
  
  async delete(id: number) {
    const aluno = await this.repo.findOne({ where: { id } });

    if (!aluno) {
      throw new NotFoundException('Aluno não encontrado');
    }

    await this.repo.delete(id);

    return { message: 'Aluno removido com sucesso' };
  }

  async create(dto: CreateAlunoDto) {
    const aluno = new Aluno();
    aluno.nome = dto.nome;
    aluno.matricula = dto.matricula;
    aluno.email = dto.email;

    const saltRounds = 10;
    aluno.senha = await bcrypt.hash(dto.senha, saltRounds);

    if (dto.cursoId) {
      aluno.curso = await this.cursoRepo.findOneBy({ id: dto.cursoId });
    }

    const saved = await this.repo.save(aluno);

    // ------------------------------------------------------------------
    // ------------------------ ENVIA O EMAIL ----------------------------
    // ------------------------------------------------------------------

    await this.mailService.sendMail(
      saved.email,
      'Cadastro realizado com sucesso!',
      `
        <h2>Bem-vindo, ${saved.nome}!</h2>
        <p>Seu cadastro no Portal do Aluno foi concluído com sucesso.</p>
        <p>Agora você já pode acessar o sistema usando seu e-mail e senha.</p>
      `
    );

    return saved;
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const a = await this.repo.findOne({ where: { id } });
    if (!a) throw new NotFoundException('Aluno não encontrado');
    return a;
  }

  async findByEmail(email: string) {
    return this.repo.findOne({ where: { email } });
  }
}


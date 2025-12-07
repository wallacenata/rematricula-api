import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Disciplina } from './disciplina.entity';
import { Curso } from '../curso/curso.entity';

@Injectable()
export class DisciplinaService {
  constructor(
    @InjectRepository(Disciplina)
    private repo: Repository<Disciplina>,
    @InjectRepository(Curso)
    private cursoRepo: Repository<Curso>,
  ) {}

  async create(dto: any) {
    const curso = await this.cursoRepo.findOne({ where: { id: dto.cursoId } });
    if (!curso) throw new NotFoundException('Curso não encontrado');

    const d = this.repo.create({
      codigo: dto.codigo,
      nome: dto.nome,
      cargaHoraria: dto.cargaHoraria,
      curso,
    });

    return this.repo.save(d);
  }

  findAll() {
    return this.repo.find({ relations: ['curso'] });
  }

  async findOne(id: number) {
    const r = await this.repo.findOne({
      where: { id },
      relations: ['curso', 'turmas', 'prerequisitos'],
    });
    if (!r) throw new NotFoundException('Disciplina não encontrada');
    return r;
  }

  async update(id: number, dto: any) {
    if (dto.cursoId) {
      dto.curso = await this.cursoRepo.findOne({ where: { id: dto.cursoId } });
      delete dto.cursoId;
    }

    await this.repo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const d = await this.findOne(id);
    return this.repo.remove(d);
  }
}

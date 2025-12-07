import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Turma } from './turma.entity';
import { Disciplina } from '../disciplina/disciplina.entity';

@Injectable()
export class TurmaService {
  constructor(
    @InjectRepository(Turma)
    private repo: Repository<Turma>,
    @InjectRepository(Disciplina)
    private discRepo: Repository<Disciplina>,
  ) {}

  async create(dto: any) {
    const disciplina = await this.discRepo.findOne({ where: { id: dto.disciplinaId } });
    if (!disciplina) throw new NotFoundException('Disciplina não encontrada');

    const t = this.repo.create({
      professor: dto.professor,
      horario: dto.horario,
      periodoLetivo: dto.periodoLetivo,
      disciplina,
    });

    return this.repo.save(t);
  }

  findAll(periodo?: string) {
    return this.repo.find({
      where: periodo ? { periodoLetivo: periodo } : {},
      relations: ['disciplina'],
    });
  }

  async findOne(id: number) {
    const t = await this.repo.findOne({
      where: { id },
      relations: ['disciplina'],
    });
    if (!t) throw new NotFoundException('Turma não encontrada');
    return t;
  }

  async update(id: number, dto: any) {
    if (dto.disciplinaId) {
      dto.disciplina = await this.discRepo.findOne({ where: { id: dto.disciplinaId } });
      delete dto.disciplinaId;
    }

    await this.repo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const t = await this.findOne(id);
    return this.repo.remove(t);
  }
}

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Curso } from './curso.entity';

@Injectable()
export class CursoService {
  constructor(@InjectRepository(Curso) private repo: Repository<Curso>) {}

  create(dto: Partial<Curso>) {
    const c = this.repo.create(dto);
    return this.repo.save(c);
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const r = await this.repo.findOneBy({ id });
    if (!r) throw new NotFoundException('Curso não encontrado');
    return r;
  }

  async update(id: number, dto: Partial<Curso>) {
    await this.repo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const c = await this.findOne(id);
    return this.repo.remove(c);
  }
}

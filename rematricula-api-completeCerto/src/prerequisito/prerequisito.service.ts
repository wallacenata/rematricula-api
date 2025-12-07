import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PreRequisito } from './prerequisito.entity';
import { Disciplina } from '../disciplina/disciplina.entity';
import { CreatePreRequisitoDto } from './dto/create-prerequisito.dto';
import { UpdatePreRequisitoDto } from './dto/update-prerequisito.dto';


@Injectable()
export class PreRequisitoService {
  constructor(
    @InjectRepository(PreRequisito)
    private prereqRepo: Repository<PreRequisito>,

    @InjectRepository(Disciplina)
    private disciplinaRepo: Repository<Disciplina>,
  ) {}

  // CREATE --------------------------------------------------
  async create(dto: CreatePreRequisitoDto) {
    const disciplina = await this.disciplinaRepo.findOneBy({ id: dto.disciplinaId });
    const requisito = await this.disciplinaRepo.findOneBy({ id: dto.requisitoId });

    if (!disciplina) throw new NotFoundException('Disciplina não encontrada');
    if (!requisito) throw new NotFoundException('Disciplina requisito não encontrada');

    const prereq = this.prereqRepo.create({
      disciplina,
      disciplinaRequisito: requisito,
    });

    return await this.prereqRepo.save(prereq);
  }

  // FIND ALL ------------------------------------------------
  findAll() {
    return this.prereqRepo.find();
  }

  // FIND ONE ------------------------------------------------
  async findOne(id: number) {
    const prereq = await this.prereqRepo.findOneBy({ id });

    if (!prereq) {
      throw new NotFoundException('Pré-requisito não encontrado');
    }

    return prereq;
  }

  // UPDATE --------------------------------------------------
  async update(id: number, dto: UpdatePreRequisitoDto) {
    const prereq = await this.findOne(id);

    if (dto.disciplinaId) {
      const disciplina = await this.disciplinaRepo.findOneBy({ id: dto.disciplinaId });
      if (!disciplina) throw new NotFoundException('Disciplina não encontrada');
      prereq.disciplina = disciplina;
    }

    if (dto.requisitoId) {
      const requisito = await this.disciplinaRepo.findOneBy({ id: dto.requisitoId });
      if (!requisito) throw new NotFoundException('Disciplina requisito não encontrada');
      prereq.disciplinaRequisito = requisito;
    }

    return this.prereqRepo.save(prereq);
  }

  // REMOVE --------------------------------------------------
  async remove(id: number) {
    const prereq = await this.findOne(id);
    await this.prereqRepo.remove(prereq);
    return { message: 'Pré-requisito removido com sucesso' };
  }
}

"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TurmaService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const turma_entity_1 = require("./turma.entity");
const disciplina_entity_1 = require("../disciplina/disciplina.entity");
let TurmaService = class TurmaService {
    constructor(repo, discRepo) {
        this.repo = repo;
        this.discRepo = discRepo;
    }
    async create(dto) {
        const disciplina = await this.discRepo.findOne({ where: { id: dto.disciplinaId } });
        if (!disciplina)
            throw new common_1.NotFoundException('Disciplina não encontrada');
        const t = this.repo.create({
            professor: dto.professor,
            horario: dto.horario,
            periodoLetivo: dto.periodoLetivo,
            disciplina,
        });
        return this.repo.save(t);
    }
    findAll(periodo) {
        return this.repo.find({
            where: periodo ? { periodoLetivo: periodo } : {},
            relations: ['disciplina'],
        });
    }
    async findOne(id) {
        const t = await this.repo.findOne({
            where: { id },
            relations: ['disciplina'],
        });
        if (!t)
            throw new common_1.NotFoundException('Turma não encontrada');
        return t;
    }
    async update(id, dto) {
        if (dto.disciplinaId) {
            dto.disciplina = await this.discRepo.findOne({ where: { id: dto.disciplinaId } });
            delete dto.disciplinaId;
        }
        await this.repo.update(id, dto);
        return this.findOne(id);
    }
    async remove(id) {
        const t = await this.findOne(id);
        return this.repo.remove(t);
    }
};
exports.TurmaService = TurmaService;
exports.TurmaService = TurmaService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(turma_entity_1.Turma)),
    __param(1, (0, typeorm_1.InjectRepository)(disciplina_entity_1.Disciplina)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], TurmaService);
//# sourceMappingURL=turma.service.js.map
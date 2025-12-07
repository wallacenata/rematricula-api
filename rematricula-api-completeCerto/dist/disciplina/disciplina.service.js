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
exports.DisciplinaService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const disciplina_entity_1 = require("./disciplina.entity");
const curso_entity_1 = require("../curso/curso.entity");
let DisciplinaService = class DisciplinaService {
    constructor(repo, cursoRepo) {
        this.repo = repo;
        this.cursoRepo = cursoRepo;
    }
    async create(dto) {
        const curso = await this.cursoRepo.findOne({ where: { id: dto.cursoId } });
        if (!curso)
            throw new common_1.NotFoundException('Curso não encontrado');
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
    async findOne(id) {
        const r = await this.repo.findOne({
            where: { id },
            relations: ['curso', 'turmas', 'prerequisitos'],
        });
        if (!r)
            throw new common_1.NotFoundException('Disciplina não encontrada');
        return r;
    }
    async update(id, dto) {
        if (dto.cursoId) {
            dto.curso = await this.cursoRepo.findOne({ where: { id: dto.cursoId } });
            delete dto.cursoId;
        }
        await this.repo.update(id, dto);
        return this.findOne(id);
    }
    async remove(id) {
        const d = await this.findOne(id);
        return this.repo.remove(d);
    }
};
exports.DisciplinaService = DisciplinaService;
exports.DisciplinaService = DisciplinaService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(disciplina_entity_1.Disciplina)),
    __param(1, (0, typeorm_1.InjectRepository)(curso_entity_1.Curso)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], DisciplinaService);
//# sourceMappingURL=disciplina.service.js.map
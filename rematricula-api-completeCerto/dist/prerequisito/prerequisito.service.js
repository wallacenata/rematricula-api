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
exports.PreRequisitoService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const prerequisito_entity_1 = require("./prerequisito.entity");
const disciplina_entity_1 = require("../disciplina/disciplina.entity");
let PreRequisitoService = class PreRequisitoService {
    constructor(prereqRepo, disciplinaRepo) {
        this.prereqRepo = prereqRepo;
        this.disciplinaRepo = disciplinaRepo;
    }
    async create(dto) {
        const disciplina = await this.disciplinaRepo.findOneBy({ id: dto.disciplinaId });
        const requisito = await this.disciplinaRepo.findOneBy({ id: dto.requisitoId });
        if (!disciplina)
            throw new common_1.NotFoundException('Disciplina não encontrada');
        if (!requisito)
            throw new common_1.NotFoundException('Disciplina requisito não encontrada');
        const prereq = this.prereqRepo.create({
            disciplina,
            disciplinaRequisito: requisito,
        });
        return await this.prereqRepo.save(prereq);
    }
    findAll() {
        return this.prereqRepo.find();
    }
    async findOne(id) {
        const prereq = await this.prereqRepo.findOneBy({ id });
        if (!prereq) {
            throw new common_1.NotFoundException('Pré-requisito não encontrado');
        }
        return prereq;
    }
    async update(id, dto) {
        const prereq = await this.findOne(id);
        if (dto.disciplinaId) {
            const disciplina = await this.disciplinaRepo.findOneBy({ id: dto.disciplinaId });
            if (!disciplina)
                throw new common_1.NotFoundException('Disciplina não encontrada');
            prereq.disciplina = disciplina;
        }
        if (dto.requisitoId) {
            const requisito = await this.disciplinaRepo.findOneBy({ id: dto.requisitoId });
            if (!requisito)
                throw new common_1.NotFoundException('Disciplina requisito não encontrada');
            prereq.disciplinaRequisito = requisito;
        }
        return this.prereqRepo.save(prereq);
    }
    async remove(id) {
        const prereq = await this.findOne(id);
        await this.prereqRepo.remove(prereq);
        return { message: 'Pré-requisito removido com sucesso' };
    }
};
exports.PreRequisitoService = PreRequisitoService;
exports.PreRequisitoService = PreRequisitoService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(prerequisito_entity_1.PreRequisito)),
    __param(1, (0, typeorm_1.InjectRepository)(disciplina_entity_1.Disciplina)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], PreRequisitoService);
//# sourceMappingURL=prerequisito.service.js.map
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
exports.MatriculaService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const matricula_entity_1 = require("./matricula.entity");
const aluno_entity_1 = require("../aluno/aluno.entity");
const turma_entity_1 = require("../turma/turma.entity");
const prerequisito_entity_1 = require("../prerequisito/prerequisito.entity");
const situacao_matricula_enum_1 = require("./enum/situacao-matricula.enum");
let MatriculaService = class MatriculaService {
    constructor(repo, alunoRepo, turmaRepo, preRepo) {
        this.repo = repo;
        this.alunoRepo = alunoRepo;
        this.turmaRepo = turmaRepo;
        this.preRepo = preRepo;
    }
    async atualizaMatriculaDisciplina(alunoId, turmaId, situacao) {
        const matricula = await this.repo.findOne({ where: { turma: { id: turmaId }, aluno: { id: alunoId } } });
        if (!matricula)
            throw new common_1.BadRequestException('Aluno não matriculado.');
        matricula.situacao = situacao;
        await this.repo.save(matricula);
    }
    async matricular(alunoId, turmaId) {
        const aluno = await this.alunoRepo.findOne({ where: { id: alunoId } });
        const turma = await this.turmaRepo.findOne({ where: { id: turmaId } });
        if (!aluno || !turma)
            throw new common_1.BadRequestException('Aluno ou turma inválidos');
        const prereqs = await this.preRepo.find({ where: { disciplina: { id: turma.disciplina.id } } });
        const faltantes = [];
        for (const p of prereqs) {
            const requisitoId = p.disciplinaRequisito.id;
            const teve = await this.repo.findOne({
                where: {
                    aluno: { id: aluno.id },
                    turma: { disciplina: { id: requisitoId } },
                    situacao: situacao_matricula_enum_1.SituacaoMatricula.APROVADO,
                },
                relations: ['turma', 'turma.disciplina'],
            });
            if (!teve)
                faltantes.push(p.disciplinaRequisito);
        }
        if (faltantes.length) {
            throw new common_1.BadRequestException({ message: 'Pré-requisitos não atendidos', faltantes });
        }
        const m = this.repo.create({ aluno, turma, situacao: situacao_matricula_enum_1.SituacaoMatricula.MATRICULADO });
        return this.repo.save(m);
    }
    async listPorAluno(alunoId) {
        return this.repo.find({ where: { aluno: { id: alunoId } } });
    }
};
exports.MatriculaService = MatriculaService;
exports.MatriculaService = MatriculaService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(matricula_entity_1.MatriculaAluno)),
    __param(1, (0, typeorm_1.InjectRepository)(aluno_entity_1.Aluno)),
    __param(2, (0, typeorm_1.InjectRepository)(turma_entity_1.Turma)),
    __param(3, (0, typeorm_1.InjectRepository)(prerequisito_entity_1.PreRequisito)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], MatriculaService);
//# sourceMappingURL=matricula.service.js.map
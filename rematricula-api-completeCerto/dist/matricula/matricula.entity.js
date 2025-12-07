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
Object.defineProperty(exports, "__esModule", { value: true });
exports.MatriculaAluno = void 0;
const typeorm_1 = require("typeorm");
const aluno_entity_1 = require("../aluno/aluno.entity");
const turma_entity_1 = require("../turma/turma.entity");
let MatriculaAluno = class MatriculaAluno {
};
exports.MatriculaAluno = MatriculaAluno;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], MatriculaAluno.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => aluno_entity_1.Aluno, (a) => a.matriculas, { eager: true }),
    __metadata("design:type", aluno_entity_1.Aluno)
], MatriculaAluno.prototype, "aluno", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => turma_entity_1.Turma, { eager: true }),
    __metadata("design:type", turma_entity_1.Turma)
], MatriculaAluno.prototype, "turma", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], MatriculaAluno.prototype, "situacao", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], MatriculaAluno.prototype, "dataMatricula", void 0);
exports.MatriculaAluno = MatriculaAluno = __decorate([
    (0, typeorm_1.Entity)()
], MatriculaAluno);
//# sourceMappingURL=matricula.entity.js.map
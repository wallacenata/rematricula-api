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
exports.Disciplina = void 0;
const typeorm_1 = require("typeorm");
const curso_entity_1 = require("../curso/curso.entity");
const prerequisito_entity_1 = require("../prerequisito/prerequisito.entity");
const turma_entity_1 = require("../turma/turma.entity");
let Disciplina = class Disciplina {
};
exports.Disciplina = Disciplina;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Disciplina.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ unique: true }),
    __metadata("design:type", String)
], Disciplina.prototype, "codigo", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Disciplina.prototype, "nome", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Disciplina.prototype, "cargaHoraria", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => curso_entity_1.Curso, (c) => c.disciplinas, { eager: true }),
    __metadata("design:type", curso_entity_1.Curso)
], Disciplina.prototype, "curso", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => prerequisito_entity_1.PreRequisito, (p) => p.disciplina),
    __metadata("design:type", Array)
], Disciplina.prototype, "prerequisitos", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => turma_entity_1.Turma, (t) => t.disciplina),
    __metadata("design:type", Array)
], Disciplina.prototype, "turmas", void 0);
exports.Disciplina = Disciplina = __decorate([
    (0, typeorm_1.Entity)()
], Disciplina);
//# sourceMappingURL=disciplina.entity.js.map
"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MatriculaModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const matricula_entity_1 = require("./matricula.entity");
const matricula_service_1 = require("./matricula.service");
const matricula_controller_1 = require("./matricula.controller");
const aluno_entity_1 = require("../aluno/aluno.entity");
const turma_entity_1 = require("../turma/turma.entity");
const prerequisito_entity_1 = require("../prerequisito/prerequisito.entity");
let MatriculaModule = class MatriculaModule {
};
exports.MatriculaModule = MatriculaModule;
exports.MatriculaModule = MatriculaModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([matricula_entity_1.MatriculaAluno, aluno_entity_1.Aluno, turma_entity_1.Turma, prerequisito_entity_1.PreRequisito])],
        providers: [matricula_service_1.MatriculaService],
        controllers: [matricula_controller_1.MatriculaController],
    })
], MatriculaModule);
//# sourceMappingURL=matricula.module.js.map
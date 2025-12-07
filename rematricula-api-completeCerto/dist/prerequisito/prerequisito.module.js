"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PreRequisitoModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const prerequisito_entity_1 = require("./prerequisito.entity");
const disciplina_entity_1 = require("../disciplina/disciplina.entity");
const prerequisito_service_1 = require("./prerequisito.service");
const prerequisito_controller_1 = require("./prerequisito.controller");
let PreRequisitoModule = class PreRequisitoModule {
};
exports.PreRequisitoModule = PreRequisitoModule;
exports.PreRequisitoModule = PreRequisitoModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([prerequisito_entity_1.PreRequisito, disciplina_entity_1.Disciplina])],
        controllers: [prerequisito_controller_1.PreRequisitoController],
        providers: [prerequisito_service_1.PreRequisitoService],
    })
], PreRequisitoModule);
//# sourceMappingURL=prerequisito.module.js.map
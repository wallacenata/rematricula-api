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
exports.PreRequisito = void 0;
const typeorm_1 = require("typeorm");
const disciplina_entity_1 = require("../disciplina/disciplina.entity");
let PreRequisito = class PreRequisito {
};
exports.PreRequisito = PreRequisito;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], PreRequisito.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => disciplina_entity_1.Disciplina, (d) => d.prerequisitos, { eager: true }),
    __metadata("design:type", disciplina_entity_1.Disciplina)
], PreRequisito.prototype, "disciplina", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => disciplina_entity_1.Disciplina, { eager: true }),
    __metadata("design:type", disciplina_entity_1.Disciplina)
], PreRequisito.prototype, "disciplinaRequisito", void 0);
exports.PreRequisito = PreRequisito = __decorate([
    (0, typeorm_1.Entity)()
], PreRequisito);
//# sourceMappingURL=prerequisito.entity.js.map
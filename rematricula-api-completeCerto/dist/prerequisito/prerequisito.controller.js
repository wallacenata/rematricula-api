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
exports.PreRequisitoController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const prerequisito_service_1 = require("./prerequisito.service");
const create_prerequisito_dto_1 = require("./dto/create-prerequisito.dto");
const update_prerequisito_dto_1 = require("./dto/update-prerequisito.dto");
let PreRequisitoController = class PreRequisitoController {
    constructor(prereqService) {
        this.prereqService = prereqService;
    }
    create(dto) {
        return this.prereqService.create(dto);
    }
    findAll() {
        return this.prereqService.findAll();
    }
    findOne(id) {
        return this.prereqService.findOne(id);
    }
    update(id, dto) {
        return this.prereqService.update(id, dto);
    }
    remove(id) {
        return this.prereqService.remove(id);
    }
};
exports.PreRequisitoController = PreRequisitoController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Criar um pré-requisito' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Pré-requisito criado com sucesso.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_prerequisito_dto_1.CreatePreRequisitoDto]),
    __metadata("design:returntype", void 0)
], PreRequisitoController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar todos os pré-requisitos' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PreRequisitoController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Buscar um pré-requisito pelo ID' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], PreRequisitoController.prototype, "findOne", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Atualizar um pré-requisito' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_prerequisito_dto_1.UpdatePreRequisitoDto]),
    __metadata("design:returntype", void 0)
], PreRequisitoController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Remover um pré-requisito' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], PreRequisitoController.prototype, "remove", null);
exports.PreRequisitoController = PreRequisitoController = __decorate([
    (0, swagger_1.ApiTags)('prerequisitos'),
    (0, common_1.Controller)('prerequisitos'),
    __metadata("design:paramtypes", [prerequisito_service_1.PreRequisitoService])
], PreRequisitoController);
//# sourceMappingURL=prerequisito.controller.js.map
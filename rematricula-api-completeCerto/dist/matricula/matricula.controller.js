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
exports.MatriculaController = void 0;
const common_1 = require("@nestjs/common");
const matricula_service_1 = require("./matricula.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const create_matricula_dto_1 = require("./dto/create-matricula.dto");
const swagger_1 = require("@nestjs/swagger");
const update_situacao_matricula_dto_1 = require("./dto/update-situacao-matricula.dto");
let MatriculaController = class MatriculaController {
    constructor(service) {
        this.service = service;
    }
    async matricular(req, body) {
        const user = req.user;
        return this.service.matricular(user.id, body.turmaId);
    }
    async atualizarSituacaoMatricula(req, turmaId, body) {
        const user = req.user;
        return this.service.atualizaMatriculaDisciplina(user.id, turmaId, body.situacao);
    }
    async minhas(req) {
        const user = req.user;
        return this.service.listPorAluno(user.id);
    }
};
exports.MatriculaController = MatriculaController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiBody)({ type: create_matricula_dto_1.CreateMatriculaDto }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Matriculado' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_matricula_dto_1.CreateMatriculaDto]),
    __metadata("design:returntype", Promise)
], MatriculaController.prototype, "matricular", null);
__decorate([
    (0, common_1.Patch)(':turmaId'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiBody)({ type: update_situacao_matricula_dto_1.UpdateSituacaoMatriculaDto }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Matriculado' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('turmaId', common_1.ParseIntPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number, update_situacao_matricula_dto_1.UpdateSituacaoMatriculaDto]),
    __metadata("design:returntype", Promise)
], MatriculaController.prototype, "atualizarSituacaoMatricula", null);
__decorate([
    (0, common_1.Get)('me'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Minhas matrículas' }),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], MatriculaController.prototype, "minhas", null);
exports.MatriculaController = MatriculaController = __decorate([
    (0, swagger_1.ApiTags)('Matrículas'),
    (0, common_1.Controller)('matriculas'),
    __metadata("design:paramtypes", [matricula_service_1.MatriculaService])
], MatriculaController);
//# sourceMappingURL=matricula.controller.js.map
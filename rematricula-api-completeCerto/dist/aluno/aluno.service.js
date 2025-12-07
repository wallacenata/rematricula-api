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
exports.AlunoService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const aluno_entity_1 = require("./aluno.entity");
const bcrypt = require("bcrypt");
const curso_entity_1 = require("../curso/curso.entity");
const mail_service_1 = require("../mail/mail.service");
let AlunoService = class AlunoService {
    constructor(repo, cursoRepo, mailService) {
        this.repo = repo;
        this.cursoRepo = cursoRepo;
        this.mailService = mailService;
    }
    async delete(id) {
        const aluno = await this.repo.findOne({ where: { id } });
        if (!aluno) {
            throw new common_1.NotFoundException('Aluno não encontrado');
        }
        await this.repo.delete(id);
        return { message: 'Aluno removido com sucesso' };
    }
    async create(dto) {
        const aluno = new aluno_entity_1.Aluno();
        aluno.nome = dto.nome;
        aluno.matricula = dto.matricula;
        aluno.email = dto.email;
        const saltRounds = 10;
        aluno.senha = await bcrypt.hash(dto.senha, saltRounds);
        if (dto.cursoId) {
            aluno.curso = await this.cursoRepo.findOneBy({ id: dto.cursoId });
        }
        const saved = await this.repo.save(aluno);
        await this.mailService.sendMail(saved.email, 'Cadastro realizado com sucesso!', `
        <h2>Bem-vindo, ${saved.nome}!</h2>
        <p>Seu cadastro no Portal do Aluno foi concluído com sucesso.</p>
        <p>Agora você já pode acessar o sistema usando seu e-mail e senha.</p>
      `);
        return saved;
    }
    findAll() {
        return this.repo.find();
    }
    async findOne(id) {
        const a = await this.repo.findOne({ where: { id } });
        if (!a)
            throw new common_1.NotFoundException('Aluno não encontrado');
        return a;
    }
    async findByEmail(email) {
        return this.repo.findOne({ where: { email } });
    }
};
exports.AlunoService = AlunoService;
exports.AlunoService = AlunoService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(aluno_entity_1.Aluno)),
    __param(1, (0, typeorm_1.InjectRepository)(curso_entity_1.Curso)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        mail_service_1.MailService])
], AlunoService);
//# sourceMappingURL=aluno.service.js.map
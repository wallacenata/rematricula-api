"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const config_1 = require("@nestjs/config");
const auth_module_1 = require("./auth/auth.module");
const aluno_module_1 = require("./aluno/aluno.module");
const curso_module_1 = require("./curso/curso.module");
const disciplina_module_1 = require("./disciplina/disciplina.module");
const turma_module_1 = require("./turma/turma.module");
const matricula_module_1 = require("./matricula/matricula.module");
const prerequisito_module_1 = require("./prerequisito/prerequisito.module");
const mail_module_1 = require("./mail/mail.module");
const app_controller_1 = require("./app.controller");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
            typeorm_1.TypeOrmModule.forRoot({
                type: 'sqlite',
                database: 'rematricula.sqlite',
                entities: [__dirname + '/**/*.entity.{ts,js}'],
                synchronize: true,
            }),
            auth_module_1.AuthModule,
            aluno_module_1.AlunoModule,
            curso_module_1.CursoModule,
            disciplina_module_1.DisciplinaModule,
            prerequisito_module_1.PreRequisitoModule,
            turma_module_1.TurmaModule,
            matricula_module_1.MatriculaModule,
            mail_module_1.MailModule,
        ],
        controllers: [app_controller_1.AppController],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';

import { AuthModule } from './auth/auth.module';
import { AlunoModule } from './aluno/aluno.module';
import { CursoModule } from './curso/curso.module';
import { DisciplinaModule } from './disciplina/disciplina.module';
import { TurmaModule } from './turma/turma.module';
import { MatriculaModule } from './matricula/matricula.module';
import { PreRequisitoModule } from './prerequisito/prerequisito.module';

import { MailModule } from './mail/mail.module'; 

import { AppController } from './app.controller';

@Module({
  imports: [
   
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'rematricula.sqlite',
      entities: [__dirname + '/**/*.entity.{ts,js}'],
      synchronize: true,
    }),

    AuthModule,
    AlunoModule,
    CursoModule,
    DisciplinaModule,
    PreRequisitoModule,
    TurmaModule,
    MatriculaModule,

  
    MailModule,
  ],
  controllers: [AppController],
})
export class AppModule {}

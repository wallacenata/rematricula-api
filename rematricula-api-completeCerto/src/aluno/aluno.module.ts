import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Aluno } from './aluno.entity';
import { AlunoService } from './aluno.service';
import { AlunoController } from './aluno.controller';
import { Curso } from '../curso/curso.entity';
import { MailModule } from '../mail/mail.module';   // <-- ADICIONE ESTA LINHA

@Module({
  imports: [
    TypeOrmModule.forFeature([Aluno, Curso]),
    MailModule, 
  ],
  providers: [AlunoService],
  controllers: [AlunoController],
  exports: [AlunoService],
})
export class AlunoModule {}

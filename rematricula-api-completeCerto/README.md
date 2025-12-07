# Rematrícula API --- NestJS

API completa para gerenciamento de rematrícula, construída com NestJS,
TypeORM, SQLite e autenticação JWT.

## Recursos principais

- Autenticação JWT
- CRUD de alunos
- CRUD de professores
- CRUD de cursos
- CRUD de turmas
- Matrículas com regras de negócio
- Controle de pré-requisitos
- Módulo completo de usuários
- Documentação automática com Swagger
- Suporte a Docker + Docker Compose

## Tecnologias

-   Node.js
-   NestJS
-   TypeORM
-   SQLite
-   JWT
-   Docker
-   Swagger

## Estrutura do projeto

src/
 ├── aluno/
 ├── auth/
 ├── curso/
 ├── matricula/
 ├── professor/
 ├── prerequisito/
 ├── swagger/
 ├── turma/
 ├── usuario/
 ├── app.module.ts
 └── main.ts

Cada módulo possui:

- controller.ts
- service.ts
- entity.ts
- dto/

## Configuração

 Crie um arquivo .env na raiz do projeto:

 PORT=3000
 JWT_SECRET=seu_token_secreto_aqui
 JWT_EXPIRES_IN=1d
 DATABASE_PATH=rematricula.sqlite

## Instalação

``` sh
npm install
```

## Rodando o projeto

``` sh
npm run start:dev
```
``` sh
npm run build
npm run start:prod
```
# Rodando com docker

``` sh
docker-compose up --build -d
```

## Swagger

Acesse: http://localhost:3000/api

## Autenticação

Rota de login:
- POST /auth/login

Body:
{
  "email": "admin@email.com",
  "password": "123456"
}

Token que deve ser enviado no header:
Authorization: Bearer <token>

## Módulos Disponíveis

Aluno:

- Criar, listar, editar, deletar alunos
- Entidade: aluno.entity.ts

Curso:

- CRUD de cursos
- Contém carga horária e informações básicas

Professor:
- Cadastro e gestão de professores

Turma:

- Gerenciamento de turmas
- Associações com curso e professor

Matrícula:

- Realizar matrícula
- Verificar disponibilidade
- Validação de pré-requisitos

Usuário:

- Usuários do sistema que podem se autenticar

Pré-requisitos:

- Controla dependências entre cursos



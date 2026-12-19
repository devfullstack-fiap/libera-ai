# Libera Aí — Plataforma de Solicitação e Análise de Crédito

Projeto do hackathon da fase da pós-graduação FIAP: plataforma em que clientes simulam e solicitam crédito e analistas avaliam as solicitações, com regras de negócio, histórico imutável de status e dashboard de indicadores.

## Estrutura do repositório

- `backend/` — API em NestJS + TypeScript, PostgreSQL via TypeORM
- `frontend/` — aplicação web em React + TypeScript + Vite, Styled Components
- `docs/` — documentação de arquitetura, APIs e decisões técnicas (ADRs)

## Como rodar localmente

### Backend com Docker Compose

Pré-requisitos: Docker e Docker Compose v2.

```bash
cp backend/.env.example backend/.env
docker compose --env-file backend/.env up --build
```

A API fica disponível em `http://localhost:3000` e o PostgreSQL em `localhost:5432`. O Compose aguarda o healthcheck do PostgreSQL antes de iniciar a API, aplica as migrations e verifica a API em `GET /health`. Para encerrar, use `docker compose down`; para também remover os dados locais, use `docker compose down -v`.

O Compose usa valores locais de desenvolvimento por padrão. Não reutilize essas credenciais em ambientes compartilhados ou de produção.

### Backend sem Docker

Pré-requisitos: Node.js 22+ e PostgreSQL 16+.

```bash
cp backend/.env.example backend/.env
cd backend
npm ci
npm run build
npm run migration:run
npm run start:dev
```

O banco deve estar disponível conforme as variáveis de `backend/.env` antes de aplicar as migrations. Os testes unitários são executados com `npm test` dentro de `backend/`.

### Fluxo de contribuição

Crie uma branch a partir da branch padrão, implemente a issue, execute build e testes, abra um pull request referenciando a issue e aguarde revisão antes do merge. Não envie arquivos `.env` nem credenciais reais; use o `.env.example` versionado como modelo.

## Organização do trabalho

As atividades estão nas issues deste repositório, organizadas por etapas no GitHub Projects: 1 - Fundação, 2 - Cadastros base, 3 - Núcleo da solicitação, 4 - Regras e serviços, 5 - Experiência do analista, 6 - Jornada completa, 7 - Entrega.

Fluxo: pegar a issue, criar branch, desenvolver, abrir PR referenciando a issue, revisão humana e merge.

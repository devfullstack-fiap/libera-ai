# Libera Aí — Plataforma de Solicitação e Análise de Crédito

Projeto do hackathon da fase da pós-graduação FIAP: plataforma em que clientes simulam e solicitam crédito e analistas avaliam as solicitações, com regras de negócio, histórico imutável de status e dashboard de indicadores.

## Estrutura do repositório

- `backend/` — API em NestJS + TypeScript, PostgreSQL via TypeORM
- `frontend/` — aplicação web em React + TypeScript + Vite, Styled Components
- `docs/` — documentação de arquitetura, APIs e decisões técnicas (ADRs)

## Como rodar localmente

Pré-requisitos e comandos serão detalhados conforme a fundação de cada frente for entregue (issues #1 e #2). A execução conteinerizada via Docker Compose está prevista na fundação do backend.

## Organização do trabalho

As atividades estão nas issues deste repositório, organizadas por etapas no GitHub Projects: 1 - Fundação, 2 - Cadastros base, 3 - Núcleo da solicitação, 4 - Regras e serviços, 5 - Experiência do analista, 6 - Jornada completa, 7 - Entrega.

Fluxo: pegar a issue, criar branch, desenvolver, abrir PR referenciando a issue, revisão humana e merge.

# Libera Aí — Frontend

React + TypeScript + Vite, Axios, Styled Components e React Router.

## Estrutura

- `src/app` — configuração (`config/`), `App.tsx` e rotas (`routes.tsx`)
- `src/context` — contextos globais da aplicação (ex.: `AuthContext`)
- `src/features/*` — módulos por funcionalidade (`analyst`, `auth`, `dashboard`, `home`, `request`, `simulation`, `tracking`)
- `src/services` — cliente Axios e serviços de integração com a API
- `src/shared` — modelos, utilitários e componentes reutilizáveis
- `src/test` — helpers e configuração de testes (Vitest / Testing Library)
- `src/theme` — tema centralizado (cores, tipografia, espaçamentos, breakpoints) e estilos globais
- `src/main.tsx` — ponto de entrada da aplicação
- `src/vite-env.d.ts` — tipagens de ambiente do Vite

## Como rodar (local)

```bash
npm install
npm run dev            # http://localhost:5173
```

## Como rodar com Docker

### Build e execução do container

```bash
docker build -t libera-ai-frontend .
docker run -d --name libera-ai-frontend -p 5173:5173 libera-ai-frontend
```

### Passando variáveis de ambiente no build (se o `Dockerfile` usar `ARG`)

```bash
docker build \
  --build-arg VITE_API_BASE_URL=http://localhost:3000 \
  -t libera-ai-frontend .
docker run -d --name libera-ai-frontend -p 5173:5173 libera-ai-frontend
```

### Parar e remover o container

```bash
docker rm -f libera-ai-frontend
```

## Scripts

`npm run dev`, `npm run build`, `npm run lint`, `npm run typecheck`, `npm run format`, `npm run test`, `npm run test:coverage`.
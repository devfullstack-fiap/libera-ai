# Libera Aí — Frontend

React + TypeScript + Vite, Styled Components e React Router.

## Estrutura

- `src/app` — App, providers e rotas
- `src/features/*` — telas por funcionalidade (auth, catalog, simulation, request, tracking, analyst, dashboard, home)
- `src/shared/components` — componentes reutilizáveis
- `src/services` — cliente/configuração da API
- `src/theme` — tema centralizado (cores, tipografia, espaçamentos, breakpoints) e estilos globais

## Como rodar

```bash
cp .env.example .env   # ajuste VITE_API_URL se necessário
npm install
npm run dev            # http://localhost:5173
```

## Scripts

`npm run dev`, `npm run build`, `npm run lint`, `npm run typecheck`, `npm run format`.

## Docker

Na raiz do repositório:

```bash
docker compose up --build frontend
```

A aplicação fica em http://localhost:5173. `VITE_API_URL` pode ser definida no ambiente.

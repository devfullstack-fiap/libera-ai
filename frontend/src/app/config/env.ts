const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim();

if (!apiBaseUrl && import.meta.env.PROD) {
  throw new Error("Variável VITE_API_BASE_URL não definida para o build de produção.");
}

export const env = {
  appEnv: import.meta.env.VITE_APP_ENV ?? "development",
  apiBaseUrl: (apiBaseUrl || "http://localhost:3000").replace(/\/+$/, ""),
  apiTimeoutMs: Number(import.meta.env.VITE_API_TIMEOUT_MS ?? 10000),
  enableMockApi: import.meta.env.VITE_ENABLE_MOCK_API === "true",
} as const;
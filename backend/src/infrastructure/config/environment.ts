export interface Environment {
  NODE_ENV: string;
  PORT: number;
  DB_HOST: string;
  DB_PORT: number;
  DB_USER: string;
  DB_PASSWORD: string;
  DB_NAME: string;
}

export function validateEnvironment(
  environment: Record<string, unknown>,
): Environment {
  const required = [
    "NODE_ENV",
    "PORT",
    "DB_HOST",
    "DB_PORT",
    "DB_USER",
    "DB_PASSWORD",
    "DB_NAME",
  ] as const;
  const missing = required.filter(
    (key) =>
      environment[key] === undefined ||
      environment[key] === null ||
      environment[key] === "",
  );

  if (missing.length > 0) {
    throw new Error(
      `Variáveis de ambiente obrigatórias ausentes: ${missing.join(", ")}`,
    );
  }

  const port = Number(environment.PORT);
  const databasePort = Number(environment.DB_PORT);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("A variável PORT deve ser um número entre 1 e 65535.");
  }
  if (
    !Number.isInteger(databasePort) ||
    databasePort < 1 ||
    databasePort > 65535
  ) {
    throw new Error("A variável DB_PORT deve ser um número entre 1 e 65535.");
  }

  return {
    ...(environment as Omit<Environment, "PORT" | "DB_PORT">),
    PORT: port,
    DB_PORT: databasePort,
  };
}

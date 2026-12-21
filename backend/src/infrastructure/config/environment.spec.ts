import { validateEnvironment } from "./environment";

const validEnvironment = {
  NODE_ENV: "test",
  PORT: "3000",
  DB_HOST: "localhost",
  DB_PORT: "5432",
  DB_USER: "libera_ai",
  DB_PASSWORD: "local-only",
  DB_NAME: "libera_ai",
};

describe("validateEnvironment", () => {
  it("falha explicitamente quando uma variável obrigatória está ausente", () => {
    const environment: Record<string, unknown> = { ...validEnvironment };
    delete environment.DB_PASSWORD;

    expect(() => validateEnvironment(environment)).toThrow(
      "Variáveis de ambiente inválidas",
    );
    expect(() => validateEnvironment(environment)).toThrow("DB_PASSWORD");
  });

  it("converte e valida as portas", () => {
    // ...mantenha as asserções de conversão que já existem aqui

    expect(() =>
      validateEnvironment({ ...validEnvironment, PORT: "70000" }),
    ).toThrow(/PORT:/);
  });

  it("aplica valores padrão para PORT e NODE_ENV", () => {
    const environment: Record<string, unknown> = { ...validEnvironment };
    delete environment.PORT;
    delete environment.NODE_ENV;

    const result = validateEnvironment(environment);

    expect(result.PORT).toBe(3000);
    expect(result.NODE_ENV).toBe("development");
  });
});

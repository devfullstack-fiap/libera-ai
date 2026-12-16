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
    const { DB_PASSWORD, ...environment } = validEnvironment;

    expect(() => validateEnvironment(environment)).toThrow(
      "Variáveis de ambiente obrigatórias ausentes: DB_PASSWORD",
    );
    expect(DB_PASSWORD).toBe("local-only");
  });

  it("converte e valida as portas", () => {
    expect(validateEnvironment(validEnvironment)).toMatchObject({
      PORT: 3000,
      DB_PORT: 5432,
    });
    expect(() =>
      validateEnvironment({ ...validEnvironment, PORT: "70000" }),
    ).toThrow("A variável PORT deve ser um número entre 1 e 65535.");
  });
});

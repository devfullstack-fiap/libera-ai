import { DataSource } from "typeorm";
import { HealthService } from "./health.service";

describe("HealthService", () => {
  it("confirma a disponibilidade do banco", async () => {
    const dataSource = {
      query: jest.fn().mockResolvedValue([{ "?column?": 1 }]),
    };
    const service = new HealthService(dataSource as unknown as DataSource);

    await expect(service.check()).resolves.toEqual({ status: "ok" });
    expect(dataSource.query).toHaveBeenCalledWith("SELECT 1");
  });

  it("propaga a falha de conexão com o banco", async () => {
    const dataSource = {
      query: jest.fn().mockRejectedValue(new Error("database offline")),
    };
    const service = new HealthService(dataSource as unknown as DataSource);

    await expect(service.check()).rejects.toThrow("database offline");
  });
});

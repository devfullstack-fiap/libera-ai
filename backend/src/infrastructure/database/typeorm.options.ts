import { ConfigService } from "@nestjs/config";
import { TypeOrmModuleOptions } from "@nestjs/typeorm";
import { Environment } from "../config/environment";

// typeorm.options.ts
export const typeOrmOptions = (
  config: ConfigService<Environment, true>,
): TypeOrmModuleOptions => ({
  type: "postgres",
  host: config.get("DB_HOST", { infer: true }),
  port: config.get("DB_PORT", { infer: true }),
  username: config.get("DB_USER", { infer: true }),
  password: config.get("DB_PASSWORD", { infer: true }),
  database: config.get("DB_NAME", { infer: true }),
  autoLoadEntities: true,
  synchronize: false,
  migrationsRun: false,
});

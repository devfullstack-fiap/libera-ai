import "dotenv/config";
import "reflect-metadata";
import { DataSource } from "typeorm";
import { validateEnvironment } from "../config/environment";

const environment = validateEnvironment(process.env);

export default new DataSource({
  type: "postgres",
  host: environment.DB_HOST,
  port: environment.DB_PORT,
  username: environment.DB_USER,
  password: environment.DB_PASSWORD,
  database: environment.DB_NAME,
  migrations: ["dist/infrastructure/database/migrations/*.js"],
  synchronize: false,
});

import { Logger, ValidationPipe } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { AppModule } from "./app.module";
import type { Environment } from "./infrastructure/config/environment";

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger("Bootstrap");
  const config = app.get<ConfigService<Environment, true>>(ConfigService);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.enableShutdownHooks();

  const port = config.get("PORT", { infer: true });
  const isProduction = config.get("NODE_ENV", { infer: true }) === "production";

  if (!isProduction) {
    const swaggerConfig = new DocumentBuilder()
      .setTitle("Libera Aí API")
      .setDescription("Documentação da API do projeto Libera Aí")
      .setVersion("1.0")
      .addBearerAuth()
      .build();

    const document = SwaggerModule.createDocument(app, swaggerConfig);
    SwaggerModule.setup("api/docs", app, document);
  }

  await app.listen(port);

  logger.log(`API disponível em: http://localhost:${port}`);
  if (!isProduction) {
    logger.log(`Swagger disponível em: http://localhost:${port}/api/docs`);
  }
}

void bootstrap();

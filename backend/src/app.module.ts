import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { validateEnvironment } from "./infrastructure/config/environment";
import { HealthModule } from "./health/health.module";
import { typeOrmOptions } from "./infrastructure/database/typeorm.options";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: validateEnvironment,
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: typeOrmOptions,
    }),
    HealthModule,
  ],
})
export class AppModule {}

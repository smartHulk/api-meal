import "reflect-metadata";
import { DataSource } from "typeorm";
import { entities } from "./entities";
import { SnakeNamingStrategy } from "./common/database/snake-naming.strategy";
import { ConfigModule } from "@nestjs/config";
import { resolve } from "path";

ConfigModule.forRoot({
  envFilePath: [resolve(__dirname, "../.env.local"), resolve(__dirname, "../.env")],
});

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST ?? "localhost",
  port: Number(process.env.DB_PORT ?? 5432),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities,
  namingStrategy: new SnakeNamingStrategy(),
  migrations: ["src/migrations/*.ts"],
  synchronize: false,
  logging: false,
});
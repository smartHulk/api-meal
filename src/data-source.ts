import 'reflect-metadata';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { DataSource } from 'typeorm';
import { entities } from './entities';
import { SnakeNamingStrategy } from './common/database/snake-naming.strategy';

// Data source for the TypeORM CLI (`pnpm typeorm ...`), which runs outside Nest.
// Same precedence as ConfigModule in app.module.ts: process.env, then .env.local, then .env
// (loadEnvFile never overrides a variable that is already set).
for (const file of ['../.env.local', '../.env']) {
  const path = resolve(__dirname, file);
  if (existsSync(path)) process.loadEnvFile(path);
}

// .ts when run through ts-node from src/, .js when run from dist/ (where *.d.ts files also exist).
const ext = __filename.endsWith('.ts') ? 'ts' : 'js';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST ?? 'localhost',
  port: Number(process.env.DB_PORT ?? 5432),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities,
  namingStrategy: new SnakeNamingStrategy(),
  migrations: [resolve(__dirname, `migrations/*.${ext}`)],
  synchronize: false,
  logging: false,
});

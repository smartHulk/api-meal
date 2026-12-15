# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Package manager is **pnpm**.

```bash
pnpm install
pnpm run start:dev          # watch mode (port from $PORT, default 3000)
pnpm run build              # nest build -> dist/
pnpm run lint               # oxlint --type-aware on src/ and test/
pnpm run format             # prettier on src/ and test/
pnpm run test               # unit tests (*.spec.ts, anywhere under the repo)
pnpm run test:e2e           # e2e tests (test/*.e2e-spec.ts, config test/jest-e2e.json)
pnpm run test -- src/app.controller.spec.ts   # single test file
pnpm run test -- -t "name of test"            # single test by name
```

Jest is launched through `node --experimental-vm-modules`; use the pnpm scripts rather than calling `jest` directly. Jest reads path aliases from `tsconfig.json` `paths` (none defined yet).

Lint rules of note (`.oxlintrc.json`): `no-floating-promises` is an error (await or `void` every promise); `no-explicit-any` is off.

## Environment & database

- PostgreSQL via TypeORM. Connection settings come from `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, loaded by `@nestjs/config` from `.env.local` then `.env`.
- `synchronize: false` everywhere: schema changes go through migrations in `src/migrations/`.
- There are two TypeORM configurations that must be kept in step:
  - `src/app.module.ts` — runtime connection (`TypeOrmModule.forRoot`, `entities: [Recipe]` plus `autoLoadEntities`).
  - `src/data-source.ts` — standalone `DataSource` for the TypeORM CLI (migrations glob `src/migrations/*.ts`, explicit entity list). A new entity must be added here for migrations to see it.
- No npm script wraps the TypeORM CLI; call it directly against `src/data-source.ts`:
  ```bash
  ./node_modules/.bin/typeorm-ts-node-commonjs migration:show -d src/data-source.ts
  ./node_modules/.bin/typeorm-ts-node-commonjs migration:run -d src/data-source.ts
  ./node_modules/.bin/typeorm-ts-node-commonjs migration:generate src/migrations/<Name> -d src/data-source.ts --dryrun  # schema drift check
  ```

## Architecture

NestJS 12 app, TypeScript (`module: nodenext`, strict, decorators enabled). Features live in `src/<feature>/` and follow a **one-controller-per-action / use-case** layout rather than the usual Nest single controller + service:

```
src/recipe/
  controller/   one class per endpoint (create-recipe.controller.ts, read-all-recipe.controller.ts, ...)
  use-case/     one class per operation, injected into its controller; talks to TypeORM Repository<Recipe> directly
  dto/          Zod schemas + `zod.infer` types (no class-validator)
  entity/       TypeORM entities; Recipe has a static fromDto() factory
  repository/   placeholder (empty)
  recipe.module.ts   registers controllers + use-cases, TypeOrmModule.forFeature([Recipe])
```

Each subfolder exposes an `index.ts` barrel; import from the folder (`'../use-case'`). When adding an action: create controller + use-case, export them from the barrels, and register both in the feature module.

- **Validation**: `src/common/pipe/zod-validation.pipe.ts` — apply per route with `@UsePipes(new ZodValidationPipe(Schema))`; failures throw `BadRequestException` with Zod issues.
- **IDs**: string ULIDs (`ulid` package), set in a `@BeforeInsert` hook on the entity.
- **Recipe ingredients** are stored as `jsonb`, keyed by number of servings: `{ "<servings>": { "<ingredient>": { quantity, unit } } }`. See `example.json` for a sample payload. The `Unit` union is duplicated in `recipe.entity.ts`, `dto/create-recipe.dto.ts`, `dto/update-recipe.dto.ts` and `src/types/recipe.ts` — they have drifted; keep them aligned when touching units.
- `src/user/` holds a `User` entity/interface only (roles `customer | staff | admin`); it is not registered in any module or data source yet.
- CORS is enabled globally in `main.ts`.

API requests for manual testing are in the Postman workspace (`postman/`, `.postman/`).

import { MigrationInterface, QueryRunner } from 'typeorm';

/** Recipe now extends TimestampedEntity: updated_at becomes NOT NULL, like on every other table. */
export class RecipeExtendsTimestampedEntity1797384897813 implements MigrationInterface {
  name = 'RecipeExtendsTimestampedEntity1797384897813';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Rows never updated get their creation date, as TimestampedEntity does on insert.
    await queryRunner.query(
      `UPDATE "torii_recipe" SET "updated_at" = "created_at" WHERE "updated_at" IS NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_recipe" ALTER COLUMN "updated_at" SET NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // The backfilled values are kept: they cannot be told apart from real ones.
    await queryRunner.query(
      `ALTER TABLE "torii_recipe" ALTER COLUMN "updated_at" DROP NOT NULL`,
    );
  }
}

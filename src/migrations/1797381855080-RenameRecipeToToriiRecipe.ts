import { MigrationInterface, QueryRunner } from 'typeorm';

export class RenameRecipeToToriiRecipe1797381855080 implements MigrationInterface {
  name = 'RenameRecipeToToriiRecipe1797381855080';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "recipe" RENAME TO "torii_recipe"`);
    await queryRunner.query(
      `ALTER TABLE "torii_recipe" RENAME CONSTRAINT "PK_e365a2fedf57238d970e07825ca" TO "PK_f7e768f0ed7c0d82ae658125d83"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "torii_recipe" RENAME CONSTRAINT "PK_f7e768f0ed7c0d82ae658125d83" TO "PK_e365a2fedf57238d970e07825ca"`,
    );
    await queryRunner.query(`ALTER TABLE "torii_recipe" RENAME TO "recipe"`);
  }
}

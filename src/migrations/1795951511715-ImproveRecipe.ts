import { MigrationInterface, QueryRunner } from "typeorm";

export class ImproveRecipe1795951511715 implements MigrationInterface {
    name = 'ImproveRecipe1795951511715'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "recipe" DROP COLUMN "ingredients"`);
        await queryRunner.query(`ALTER TABLE "recipe" ADD "ingredients" jsonb NOT NULL`);
        await queryRunner.query(`ALTER TABLE "recipe" DROP COLUMN "servings"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "recipe" ADD "servings" integer`);
        await queryRunner.query(`ALTER TABLE "recipe" DROP COLUMN "ingredients"`);
        await queryRunner.query(`ALTER TABLE "recipe" ADD "ingredients" text NOT NULL`);
    }

}
1
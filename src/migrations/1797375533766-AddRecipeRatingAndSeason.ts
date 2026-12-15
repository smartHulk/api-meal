import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddRecipeRatingAndSeason1797375533766 implements MigrationInterface {
  name = 'AddRecipeRatingAndSeason1797375533766';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "recipe" ADD "rating" integer`);
    await queryRunner.query(
      `ALTER TABLE "recipe" ADD "season" character varying(20) NOT NULL DEFAULT 'none'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "recipe" DROP COLUMN "season"`);
    await queryRunner.query(`ALTER TABLE "recipe" DROP COLUMN "rating"`);
  }
}

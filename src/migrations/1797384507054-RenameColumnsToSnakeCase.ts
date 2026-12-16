import { MigrationInterface, QueryRunner } from 'typeorm';

/** Columns move from camelCase to snake_case (SnakeNamingStrategy). Renames only: no data is lost. */
export class RenameColumnsToSnakeCase1797384507054 implements MigrationInterface {
  name = 'RenameColumnsToSnakeCase1797384507054';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "torii_recipe" RENAME COLUMN "cookingTime" TO "cooking_time"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_recipe" RENAME COLUMN "createdAt" TO "created_at"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_recipe" RENAME COLUMN "updatedAt" TO "updated_at"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_user" RENAME COLUMN "createdAt" TO "created_at"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_user" RENAME COLUMN "updatedAt" TO "updated_at"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_user" RENAME COLUMN "emailVerified" TO "email_verified"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_home" RENAME COLUMN "createdAt" TO "created_at"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_home" RENAME COLUMN "updatedAt" TO "updated_at"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_home_user" RENAME COLUMN "createdAt" TO "created_at"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_home_user" RENAME COLUMN "updatedAt" TO "updated_at"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_home_user" RENAME COLUMN "homeId" TO "home_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_home_user" RENAME COLUMN "userId" TO "user_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_home_user" RENAME COLUMN "homeRole" TO "home_role"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_meal_plan" RENAME COLUMN "createdAt" TO "created_at"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_meal_plan" RENAME COLUMN "updatedAt" TO "updated_at"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_meal_plan" RENAME COLUMN "homeId" TO "home_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_meal_plan" RENAME COLUMN "weekStartDay" TO "week_start_day"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_meal_plan_entry" RENAME COLUMN "createdAt" TO "created_at"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_meal_plan_entry" RENAME COLUMN "updatedAt" TO "updated_at"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_meal_plan_entry" RENAME COLUMN "mealPlanId" TO "meal_plan_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_meal_plan_entry" RENAME COLUMN "mealDate" TO "meal_date"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_meal_plan_entry" RENAME COLUMN "slotLabel" TO "slot_label"`,
    );
    // Constraint names are hashed from column names, so they follow.
    await queryRunner.query(
      `ALTER TABLE "torii_meal_plan_entry" RENAME CONSTRAINT "PK_1a7209d10d0ec62c757c812a297" TO "PK_558d49752536f1306e6f88dee4d"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_meal_plan" RENAME CONSTRAINT "REL_05ead7b4ed3548ec2f30b5613b" TO "REL_b9c4c4ddde87533e423e00956f"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_home_user" RENAME CONSTRAINT "PK_cf152444153a578cd074faa01da" TO "PK_bb414c31ee58e3198188e7f21e8"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_meal_plan_entry" RENAME CONSTRAINT "FK_d7d7dc22ed952ecd816739362a6" TO "FK_4d6426a317af488ccf4aa964b3f"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_meal_plan" RENAME CONSTRAINT "FK_05ead7b4ed3548ec2f30b5613bd" TO "FK_b9c4c4ddde87533e423e00956f0"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_home_user" RENAME CONSTRAINT "FK_2411aea6307e776b9db6f7d3c69" TO "FK_27de14f46a095fa1320ca81bb41"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_home_user" RENAME CONSTRAINT "FK_334b4730a121303e110deea052f" TO "FK_0adb3f21050718b88533f27de78"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "torii_home_user" RENAME CONSTRAINT "FK_0adb3f21050718b88533f27de78" TO "FK_334b4730a121303e110deea052f"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_home_user" RENAME CONSTRAINT "FK_27de14f46a095fa1320ca81bb41" TO "FK_2411aea6307e776b9db6f7d3c69"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_meal_plan" RENAME CONSTRAINT "FK_b9c4c4ddde87533e423e00956f0" TO "FK_05ead7b4ed3548ec2f30b5613bd"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_meal_plan_entry" RENAME CONSTRAINT "FK_4d6426a317af488ccf4aa964b3f" TO "FK_d7d7dc22ed952ecd816739362a6"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_home_user" RENAME CONSTRAINT "PK_bb414c31ee58e3198188e7f21e8" TO "PK_cf152444153a578cd074faa01da"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_meal_plan" RENAME CONSTRAINT "REL_b9c4c4ddde87533e423e00956f" TO "REL_05ead7b4ed3548ec2f30b5613b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_meal_plan_entry" RENAME CONSTRAINT "PK_558d49752536f1306e6f88dee4d" TO "PK_1a7209d10d0ec62c757c812a297"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_meal_plan_entry" RENAME COLUMN "slot_label" TO "slotLabel"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_meal_plan_entry" RENAME COLUMN "meal_date" TO "mealDate"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_meal_plan_entry" RENAME COLUMN "meal_plan_id" TO "mealPlanId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_meal_plan_entry" RENAME COLUMN "updated_at" TO "updatedAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_meal_plan_entry" RENAME COLUMN "created_at" TO "createdAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_meal_plan" RENAME COLUMN "week_start_day" TO "weekStartDay"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_meal_plan" RENAME COLUMN "home_id" TO "homeId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_meal_plan" RENAME COLUMN "updated_at" TO "updatedAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_meal_plan" RENAME COLUMN "created_at" TO "createdAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_home_user" RENAME COLUMN "home_role" TO "homeRole"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_home_user" RENAME COLUMN "user_id" TO "userId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_home_user" RENAME COLUMN "home_id" TO "homeId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_home_user" RENAME COLUMN "updated_at" TO "updatedAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_home_user" RENAME COLUMN "created_at" TO "createdAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_home" RENAME COLUMN "updated_at" TO "updatedAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_home" RENAME COLUMN "created_at" TO "createdAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_user" RENAME COLUMN "email_verified" TO "emailVerified"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_user" RENAME COLUMN "updated_at" TO "updatedAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_user" RENAME COLUMN "created_at" TO "createdAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_recipe" RENAME COLUMN "updated_at" TO "updatedAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_recipe" RENAME COLUMN "created_at" TO "createdAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "torii_recipe" RENAME COLUMN "cooking_time" TO "cookingTime"`,
    );
  }
}

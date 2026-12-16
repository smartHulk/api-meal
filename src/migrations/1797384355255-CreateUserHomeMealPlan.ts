import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateUserHomeMealPlan1797384355255 implements MigrationInterface {
  name = 'CreateUserHomeMealPlan1797384355255';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE "torii_meal_plan_entry" (
                "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL,
                "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL,
                "id" character(26) NOT NULL,
                "mealPlanId" character(26) NOT NULL,
                "mealDate" date NOT NULL,
                "slotLabel" text NOT NULL,
                "label" text NOT NULL,
                "servings" integer NOT NULL DEFAULT '1',
                CONSTRAINT "PK_1a7209d10d0ec62c757c812a297" PRIMARY KEY ("id", "mealDate")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "torii_meal_plan" (
                "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL,
                "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL,
                "id" character(26) NOT NULL,
                "homeId" character(26) NOT NULL,
                "weekStartDay" smallint NOT NULL DEFAULT '1',
                "slots" jsonb NOT NULL DEFAULT '[]',
                CONSTRAINT "REL_05ead7b4ed3548ec2f30b5613b" UNIQUE ("homeId"),
                CONSTRAINT "PK_ffe2c7a132267b0ce34d8daf7d2" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "torii_home" (
                "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL,
                "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL,
                "id" character(26) NOT NULL,
                "name" text NOT NULL,
                "description" text,
                CONSTRAINT "PK_97df8a308a142ff8c0e64a773ad" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "torii_home_user" (
                "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL,
                "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL,
                "homeId" character(26) NOT NULL,
                "userId" character(26) NOT NULL,
                "homeRole" text NOT NULL DEFAULT 'member',
                CONSTRAINT "PK_cf152444153a578cd074faa01da" PRIMARY KEY ("homeId", "userId")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "torii_user" (
                "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL,
                "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL,
                "id" character(26) NOT NULL,
                "email" text NOT NULL,
                "roles" text NOT NULL,
                "alias" text NOT NULL,
                "password" text NOT NULL,
                "emailVerified" boolean NOT NULL DEFAULT false,
                CONSTRAINT "UQ_ebc242b9bb6c98fc51fcad1c725" UNIQUE ("email"),
                CONSTRAINT "PK_e1c6cea8121b1bac8ead860a1c4" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            ALTER TABLE "torii_meal_plan_entry"
            ADD CONSTRAINT "FK_d7d7dc22ed952ecd816739362a6" FOREIGN KEY ("mealPlanId") REFERENCES "torii_meal_plan"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "torii_meal_plan"
            ADD CONSTRAINT "FK_05ead7b4ed3548ec2f30b5613bd" FOREIGN KEY ("homeId") REFERENCES "torii_home"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "torii_home_user"
            ADD CONSTRAINT "FK_2411aea6307e776b9db6f7d3c69" FOREIGN KEY ("homeId") REFERENCES "torii_home"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "torii_home_user"
            ADD CONSTRAINT "FK_334b4730a121303e110deea052f" FOREIGN KEY ("userId") REFERENCES "torii_user"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "torii_home_user" DROP CONSTRAINT "FK_334b4730a121303e110deea052f"
        `);
    await queryRunner.query(`
            ALTER TABLE "torii_home_user" DROP CONSTRAINT "FK_2411aea6307e776b9db6f7d3c69"
        `);
    await queryRunner.query(`
            ALTER TABLE "torii_meal_plan" DROP CONSTRAINT "FK_05ead7b4ed3548ec2f30b5613bd"
        `);
    await queryRunner.query(`
            ALTER TABLE "torii_meal_plan_entry" DROP CONSTRAINT "FK_d7d7dc22ed952ecd816739362a6"
        `);
    await queryRunner.query(`
            DROP TABLE "torii_user"
        `);
    await queryRunner.query(`
            DROP TABLE "torii_home_user"
        `);
    await queryRunner.query(`
            DROP TABLE "torii_home"
        `);
    await queryRunner.query(`
            DROP TABLE "torii_meal_plan"
        `);
    await queryRunner.query(`
            DROP TABLE "torii_meal_plan_entry"
        `);
  }
}

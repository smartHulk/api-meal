import { Recipe } from '@recipe/entity/recipe.entity';
import { User } from '@user/entity/user.entity';
import { Home } from '@home/entity/home.entity';
import { HomeUser } from '@home/entity/home-user.entity';
import { MealPlan } from '@meal-plan/entity/meal-plan.entity';
import { MealPlanEntry } from '@meal-plan/entity/meal-entry.entity';

/** Every TypeORM entity. Shared by the Nest app (app.module.ts) and the CLI data source (data-source.ts). */
export const entities = [Recipe, User, Home, HomeUser, MealPlan, MealPlanEntry];

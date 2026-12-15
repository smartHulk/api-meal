import { Module } from '@nestjs/common';
import { CreateRecipeController, ReadAllRecipeController, UpdateRecipeController } from './controller';
import { CreateRecipeUseCase, ReadAllRecipeUseCase, UpdateRecipeUseCase } from './use-case';
import { Recipe } from './entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  controllers: [
    CreateRecipeController,
    ReadAllRecipeController,
    UpdateRecipeController,
  ],
  imports: [TypeOrmModule.forFeature([Recipe])],
   exports: [TypeOrmModule],
  providers: [
    CreateRecipeUseCase,
    ReadAllRecipeUseCase,
    UpdateRecipeUseCase,
  ],
})
export class RecipeModule {}
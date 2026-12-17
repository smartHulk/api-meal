import { Module } from '@nestjs/common';
import {
  CreateRecipeController,
  ReadAllRecipeController,
  ReadOneRecipeController,
  UpdateRecipeController,
} from './controller';
import {
  CreateRecipeUseCase,
  ReadAllRecipeUseCase,
  ReadOneRecipeUseCase,
  UpdateRecipeUseCase,
} from './use-case';
import { Recipe } from './entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  controllers: [
    CreateRecipeController,
    ReadAllRecipeController,
    ReadOneRecipeController,
    UpdateRecipeController,
  ],
  imports: [TypeOrmModule.forFeature([Recipe])],
   exports: [TypeOrmModule],
  providers: [
    CreateRecipeUseCase,
    ReadAllRecipeUseCase,
    ReadOneRecipeUseCase,
    UpdateRecipeUseCase,
  ],
})
export class RecipeModule {}
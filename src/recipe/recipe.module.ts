import { Module } from '@nestjs/common';
import { CreateRecipeController, ReadAllRecipeController } from './controller';
import { CreateRecipeUseCase, ReadAllRecipeUseCase } from './use-case';
import { Recipe } from './entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  controllers: [
    CreateRecipeController,
    ReadAllRecipeController
  ],
  imports: [TypeOrmModule.forFeature([Recipe])],
   exports: [TypeOrmModule],
  providers: [
    CreateRecipeUseCase,
    ReadAllRecipeUseCase
  ],
})
export class RecipeModule {}
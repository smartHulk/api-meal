import { Controller, Get } from '@nestjs/common';
import { ReadAllRecipeUseCase } from '@recipe/use-case';
import { Recipe } from '@recipe/entity';

@Controller('recipe')
export class ReadAllRecipeController {
  constructor(private readAllRecipeUseCase: ReadAllRecipeUseCase) {}
  
  @Get()
  async readAll(): Promise<Recipe[]> {
    return this.readAllRecipeUseCase.readAll();
  }
}
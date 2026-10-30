import { Controller, Get } from '@nestjs/common';
import { ReadAllRecipeUseCase } from '../use-case';
import { Recipe } from '../entity';

@Controller('recipe')
export class ReadAllRecipeController {
  constructor(private readAllRecipeUseCase: ReadAllRecipeUseCase) {}
  
  @Get()
  async readAll(): Promise<Recipe[]> {
    return this.readAllRecipeUseCase.readAll();
  }
}
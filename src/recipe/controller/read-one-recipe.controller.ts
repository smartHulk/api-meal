import { Controller, Get, Param } from '@nestjs/common';
import { ReadOneRecipeUseCase } from '@recipe/use-case';
import { Recipe } from '@recipe/entity';

@Controller('recipe')
export class ReadOneRecipeController {
  constructor(private readOneRecipeUseCase: ReadOneRecipeUseCase) {}
  
  @Get(':id')
  async readOne(@Param('id') id: string): Promise<Recipe> {
    return this.readOneRecipeUseCase.readOne(id);
  }
}
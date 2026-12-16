import { Controller, Post, Body, HttpCode, UsePipes } from '@nestjs/common';
import { CreateRecipeSchema, type CreateRecipeDto } from '@recipe/dto';
import { CreateRecipeUseCase } from '@recipe/use-case';
import { ZodValidationPipe } from '@common/pipe/zod-validation.pipe';
import { Recipe } from '@recipe/entity';

@Controller('Recipe')
export class CreateRecipeController {
  constructor(private createRecipeUseCase: CreateRecipeUseCase) {}
  
  @Post()
  @HttpCode(201)
  @UsePipes(new ZodValidationPipe(CreateRecipeSchema))
  async create(@Body() createRecipeDto: CreateRecipeDto): Promise<Recipe> {
    return await this.createRecipeUseCase.create(createRecipeDto);
  }
}
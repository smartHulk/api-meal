import { Controller, Post, Body, HttpCode, UsePipes } from '@nestjs/common';
import { CreateRecipeSchema, type CreateRecipeDto } from '../dto';
import { CreateRecipeUseCase } from '../use-case';
import { ZodValidationPipe } from '../../common/pipe/zod-validation.pipe';
import { Recipe } from '../entity';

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
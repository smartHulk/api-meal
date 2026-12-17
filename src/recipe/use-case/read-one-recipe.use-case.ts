import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Recipe } from '@recipe/entity';

@Injectable()
export class ReadOneRecipeUseCase {
  constructor(
    @InjectRepository(Recipe) private readonly recipeRepository: Repository<Recipe>,
  ) {}

  public async readOne(id: string): Promise<Recipe> {
    const recipe = await this.recipeRepository.findOne({ where: { id } });

    if (!recipe) {
      throw new NotFoundException(`Recipe ${id} not found`);
    }

    return recipe;
  }
}

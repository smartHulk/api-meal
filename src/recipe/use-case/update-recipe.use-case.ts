import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UpdateRecipeDto } from '@recipe/dto';
import { Recipe } from '@recipe/entity';

@Injectable()
export class UpdateRecipeUseCase {
  constructor(
    @InjectRepository(Recipe) private readonly recipeRepository: Repository<Recipe>,
  ) {}

  public async update(id: string, updateRecipeDto: UpdateRecipeDto): Promise<Recipe> {
    const recipe = await this.recipeRepository.findOne({ where: { id } });

    if (!recipe) {
      throw new NotFoundException(`Recipe ${id} not found`);
    }

    recipe.applyUpdate(updateRecipeDto);

    return this.recipeRepository.save(recipe);
  }
}

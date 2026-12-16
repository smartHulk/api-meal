import { InjectRepository } from '@nestjs/typeorm';
import { CreateRecipeDto } from '@recipe/dto';
import { Recipe } from '@recipe/entity';
import { Repository } from 'typeorm';

export class CreateRecipeUseCase { 
    constructor(
        @InjectRepository(Recipe) private readonly recipeRepository: Repository<Recipe>
    ) {}
  
    public create(createRecipeDto: CreateRecipeDto): Promise<Recipe> {

        const recipe = Recipe.fromDto(createRecipeDto);

        return this.recipeRepository.save(recipe);
    }
}
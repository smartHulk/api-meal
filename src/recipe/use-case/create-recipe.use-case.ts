import { InjectRepository } from '@nestjs/typeorm';
import { CreateRecipeDto } from '../dto';
import { Recipe } from '../entity';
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
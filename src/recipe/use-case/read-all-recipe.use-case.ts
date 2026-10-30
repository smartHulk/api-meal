import { InjectRepository } from "@nestjs/typeorm";
import { Recipe } from "../entity";
import { Repository } from "typeorm";

export class ReadAllRecipeUseCase {
    constructor(
        @InjectRepository(Recipe) private readonly recipeRepository: Repository<Recipe>
    ) {}
  
    public readAll(): Promise<Recipe[]> {

        return this.recipeRepository.find();
    }
}
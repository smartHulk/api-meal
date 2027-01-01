import { Entity, Column, PrimaryColumn, BeforeInsert } from 'typeorm';
import { ulid } from 'ulid';
import type { CreateRecipeDto, UpdateRecipeDto } from '@recipe/dto';
import { Season } from './season';
// import type {Unit, IngredientLine, IngredientsByServings} from "@/types";

type Unit = 'grams' | 'kg' | 'ml' | 'l' | 'piece' | 'teaspoon' | 'tablespoon' | 'centimeters' | 'pinch' | 'milliliters' | 'liters' | 'cups' | 'ounces' | 'pounds' | 'slices' | 'cloves' | 'bunch' | 'sticks' | 'cans' | 'packages' | 'bag' | 'quarts' | 'gallons' | 'pints' | 'glass' | 'cube';

type IngredientLine = { quantity: number; unit: Unit };

type IngredientsByServings = Record<string, Record<string, IngredientLine>>;

@Entity('torii_recipe')
export class Recipe {

  @PrimaryColumn()
  id: string;

  @Column()
  name!: string;

  @Column({ nullable: true })
  description?: string;

  // @Column({type: 'simple-json'})
  // ingredients: Record<string, { quantity: number; unit:  "grams" | 'kg' | "ml" | "l" | "piece" | "teaspoon" | "tablespoon" | "centimeters"}>;

  @Column({ type: 'jsonb' })
  ingredients!: IngredientsByServings;

  @Column({type: 'simple-json', nullable: true})
  steps?: Record<string, string>;

  @Column({ type: 'int', nullable: true })
  cookingTime?: number;

  @Column({ type: 'int', nullable: true })
  rating: number | null;

  @Column({ type: 'varchar', length: 20, default: Season.None })
  season: Season;

  @Column({ type: 'timestamptz' })
  createdAt: Date;

  @Column({ type: 'timestamptz', nullable: true })
  updatedAt: Date;

  @BeforeInsert()
  setDefaults(): void {
    if (!this.id) this.id = ulid();
    if (!this.createdAt) this.createdAt = new Date();
  }

  static fromDto(dto: CreateRecipeDto): Recipe {
    const recipe = new Recipe();
    recipe.name = dto.name;
    recipe.description = dto.description;
    recipe.ingredients = dto.ingredients;
    recipe.steps = dto.steps;
    recipe.cookingTime = dto.cookingTime;
    recipe.rating = dto.rating ?? null;
    recipe.season = dto.season ?? Season.None;
    return recipe;
  }

  applyUpdate(dto: UpdateRecipeDto): void {
    if (dto.name !== undefined) this.name = dto.name;
    if (dto.description !== undefined) this.description = dto.description;
    if (dto.ingredients !== undefined) this.ingredients = dto.ingredients;
    if (dto.steps !== undefined) this.steps = dto.steps;
    if (dto.cookingTime !== undefined) this.cookingTime = dto.cookingTime;
    if (dto.rating !== undefined) this.rating = dto.rating;
    if (dto.season !== undefined) this.season = dto.season;
    this.updatedAt = new Date();
  }

getAvailableServings(): number[] {
  return Object.keys(this.ingredients).map(Number).sort((a, b) => a - b);
}

getIngredientsFor(servings: number): Record<string, IngredientLine> {
  const list = this.ingredients[servings];
  if (!list) throw new Error(`Pas de variante pour ${servings} portions`);
  return list;
}

}
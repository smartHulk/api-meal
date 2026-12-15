import { Recipe } from './recipe.entity';
import type { CreateRecipeDto } from '../dto';

describe('Recipe', () => {
  const dto: CreateRecipeDto = {
    name: 'Potage',
    description: 'Soupe',
    ingredients: { '2': { carotte: { quantity: 200, unit: 'grams' } } },
    steps: { '1': 'Éplucher' },
    cookingTime: 30,
  };

  it('fromDto copies the DTO fields', () => {
    const recipe = Recipe.fromDto(dto);

    expect(recipe).toBeInstanceOf(Recipe);
    expect(recipe).toMatchObject(dto);
  });

  it('setDefaults assigns a ULID id and createdAt', () => {
    const recipe = Recipe.fromDto(dto);
    recipe.setDefaults();

    expect(recipe.id).toMatch(/^[0-9A-HJKMNP-TV-Z]{26}$/);
    expect(recipe.createdAt).toBeInstanceOf(Date);
  });

  it('setDefaults keeps an existing id', () => {
    const recipe = Recipe.fromDto(dto);
    recipe.id = 'existing';
    recipe.setDefaults();

    expect(recipe.id).toBe('existing');
  });
});

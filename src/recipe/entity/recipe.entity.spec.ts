import { Recipe } from './recipe.entity';
import { Season } from './season';
import type { CreateRecipeDto } from '@recipe/dto';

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

  it('fromDto defaults rating to null and season to none', () => {
    const recipe = Recipe.fromDto({ name: 'x', ingredients: dto.ingredients });

    expect(recipe.rating).toBeNull();
    expect(recipe.season).toBe(Season.None);
  });

  it('fromDto keeps rating and season when given', () => {
    const recipe = Recipe.fromDto({ ...dto, rating: 8, season: Season.Winter });

    expect(recipe.rating).toBe(8);
    expect(recipe.season).toBe(Season.Winter);
  });

  it('setId assigns a ULID id', () => {
    const recipe = Recipe.fromDto(dto);
    recipe.setId();

    expect(recipe.id).toMatch(/^[0-9A-HJKMNP-TV-Z]{26}$/);
  });

  it('setId keeps an existing id', () => {
    const recipe = Recipe.fromDto(dto);
    recipe.id = 'existing';
    recipe.setId();

    expect(recipe.id).toBe('existing');
  });

  it('inherits the audit dates from TimestampedEntity', () => {
    const recipe = Recipe.fromDto(dto);
    recipe.setTimestampsOnInsert();

    expect(recipe.createdAt).toBeInstanceOf(Date);
    expect(recipe.updatedAt).toEqual(recipe.createdAt);

    const created = recipe.createdAt;
    recipe.refreshUpdatedAt();
    expect(recipe.createdAt).toBe(created);
    expect(recipe.updatedAt).toBeInstanceOf(Date);
  });
});

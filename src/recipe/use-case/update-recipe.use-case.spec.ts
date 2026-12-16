import { NotFoundException } from '@nestjs/common';
import { UpdateRecipeUseCase } from './update-recipe.use-case';
import { Recipe } from '@recipe/entity';
import { UpdateRecipeSchema } from '@recipe/dto';

describe('UpdateRecipeUseCase', () => {
  const makeRecipe = () => {
    const recipe = Recipe.fromDto({
      name: 'Potage',
      ingredients: { '2': { carotte: { quantity: 200, unit: 'grams' } } },
    });
    recipe.id = 'r1';
    return recipe;
  };

  const makeRepo = (found: Recipe | null) => ({
    findOne: jest.fn().mockResolvedValue(found),
    save: jest.fn((r: Recipe) => Promise.resolve(r)),
  });

  it('applies the changes and saves', async () => {
    const repo = makeRepo(makeRecipe());
    const useCase = new UpdateRecipeUseCase(repo as any);

    const result = await useCase.update('r1', { name: 'Velouté', cookingTime: 25 });

    expect(repo.findOne).toHaveBeenCalledWith({ where: { id: 'r1' } });
    expect(result.name).toBe('Velouté');
    expect(result.cookingTime).toBe(25);
    expect(result.ingredients).toEqual({ '2': { carotte: { quantity: 200, unit: 'grams' } } });
    expect(result.updatedAt).toBeInstanceOf(Date);
    expect(repo.save).toHaveBeenCalledWith(result);
  });

  it('clears the rating when null is sent', async () => {
    const recipe = makeRecipe();
    recipe.rating = 6;
    const repo = makeRepo(recipe);
    const result = await new UpdateRecipeUseCase(repo as any).update('r1', { rating: null });
    expect(result.rating).toBeNull();
  });

  it('throws NotFoundException when the recipe does not exist', async () => {
    const repo = makeRepo(null);
    const useCase = new UpdateRecipeUseCase(repo as any);

    await expect(useCase.update('missing', { name: 'x' })).rejects.toBeInstanceOf(NotFoundException);
    expect(repo.save).not.toHaveBeenCalled();
  });
});

describe('UpdateRecipeSchema', () => {
  it('accepts a partial update', () => {
    expect(UpdateRecipeSchema.safeParse({ cookingTime: 10 }).success).toBe(true);
  });

  it('accepts rating 0..10 or null, rejects out of range', () => {
    expect(UpdateRecipeSchema.safeParse({ rating: 0 }).success).toBe(true);
    expect(UpdateRecipeSchema.safeParse({ rating: 10 }).success).toBe(true);
    expect(UpdateRecipeSchema.safeParse({ rating: null }).success).toBe(true);
    expect(UpdateRecipeSchema.safeParse({ rating: 11 }).success).toBe(false);
    expect(UpdateRecipeSchema.safeParse({ rating: 7.5 }).success).toBe(false);
  });

  it('accepts only known seasons and does not inject a default', () => {
    expect(UpdateRecipeSchema.safeParse({ season: 'autumn' }).success).toBe(true);
    expect(UpdateRecipeSchema.safeParse({ season: 'automne' }).success).toBe(false);
    const r = UpdateRecipeSchema.safeParse({ name: 'x' });
    expect(r.success && 'season' in r.data).toBe(false);
  });

  it('rejects an empty body', () => {
    expect(UpdateRecipeSchema.safeParse({}).success).toBe(false);
  });

  it('rejects ingredients not keyed by servings', () => {
    const r = UpdateRecipeSchema.safeParse({ ingredients: { carotte: { quantity: 1, unit: 'grams' } } });
    expect(r.success).toBe(false);
  });
});

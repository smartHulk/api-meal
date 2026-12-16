import { NotFoundException } from '@nestjs/common';
import { ReadOneRecipeUseCase } from './read-one-recipe.use-case';
import { Recipe } from '@recipe/entity';

describe('ReadOneRecipeUseCase', () => {
  const makeRepo = (found: Recipe | null) => ({
    findOne: jest.fn().mockResolvedValue(found),
  });

  it('returns the recipe', async () => {
    const recipe = Recipe.fromDto({
      name: 'Potage',
      ingredients: { '2': { carotte: { quantity: 200, unit: 'grams' } } },
    });
    recipe.id = 'r1';
    const repo = makeRepo(recipe);

    const result = await new ReadOneRecipeUseCase(repo as any).readOne('r1');

    expect(repo.findOne).toHaveBeenCalledWith({ where: { id: 'r1' } });
    expect(result).toBe(recipe);
  });

  it('throws NotFoundException when the recipe does not exist', async () => {
    const repo = makeRepo(null);

    await expect(new ReadOneRecipeUseCase(repo as any).readOne('missing')).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });
});

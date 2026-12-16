import zod from 'zod';
import { Season } from '@recipe/entity/season';

const ingredientSchema = zod.object({
  quantity: zod.number().positive(),
  unit: zod.enum(['grams', 'kg', 'ml', 'l', 'piece', 'teaspoon', 'tablespoon', 'centimeters', 'pinch', 'milliliters', 'liters', 'cups', 'ounces', 'pounds', 'slices', 'cloves', 'bunch', 'sticks', 'cans', 'packages', 'bag', 'quarts', 'gallons', 'pints', 'glass', 'cube']),
});

export const CreateRecipeSchema = zod.object({
    name: zod.string().min(1, 'Name is required'),
    description: zod.string().optional(),
    ingredients: zod.record(zod.string(), zod.record(zod.string(), ingredientSchema)).refine((ingredients) => Object.keys(ingredients).length > 0, 'At least one ingredient is required'),
    steps: zod.record(zod.string(), zod.string()).optional(),
    cookingTime: zod.number().int().positive('Cooking time must be a positive integer').optional(),
    rating: zod.number().int().min(0).max(10, 'Rating must be between 0 and 10').nullable().optional(),
    season: zod.enum(Season).optional(),

});

export type CreateRecipeDto = zod.infer<typeof CreateRecipeSchema>;
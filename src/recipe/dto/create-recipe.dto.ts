import zod from 'zod';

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

});

export type CreateRecipeDto = zod.infer<typeof CreateRecipeSchema>;
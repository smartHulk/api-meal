import zod from 'zod';

const ingredientSchema = zod.object({
  quantity: zod.number().positive(),
  unit: zod.enum(["grams", "piece"]),
});

export const UpdateRecipeSchema = zod.object({
    name: zod.string().optional(),
    description: zod.string().optional(),
    ingredients: zod.record(zod.string(), ingredientSchema)
                .refine((ingredients) => Object.keys(ingredients).length > 0, 'At least one ingredient is required'),
    steps: zod.record(zod.string(), zod.string()).optional(),
    cookingTime: zod.number().int().positive('Cooking time must be a positive integer').optional(),
    servings: zod.number().int().positive('Servings must be a positive integer').optional(),
});

export type UpdateRecipeDto = zod.infer<typeof UpdateRecipeSchema>;
import zod from 'zod';
import { CreateRecipeSchema } from './create-recipe.dto';

export const UpdateRecipeSchema = CreateRecipeSchema.partial().refine(
  (dto) => Object.keys(dto).length > 0,
  'At least one field must be provided',
);

export type UpdateRecipeDto = zod.infer<typeof UpdateRecipeSchema>;

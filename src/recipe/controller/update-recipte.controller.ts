import { Controller, Patch, Param, Body } from '@nestjs/common';
import { UpdateRecipeSchema, type UpdateRecipeDto } from '@recipe/dto';
import { UpdateRecipeUseCase } from '@recipe/use-case';
import { ZodValidationPipe } from '@common/pipe/zod-validation.pipe';
import { Recipe } from '@recipe/entity';

@Controller('recipe')
export class UpdateRecipeController {
  constructor(private updateRecipeUseCase: UpdateRecipeUseCase) {}

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(UpdateRecipeSchema)) updateRecipeDto: UpdateRecipeDto,
  ): Promise<Recipe> {
    return this.updateRecipeUseCase.update(id, updateRecipeDto);
  }
}

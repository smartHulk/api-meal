type Unit = 'grams' | 'kg' | 'ml' | 'l' | 'piece' | 'teaspoon' | 'tablespoon' | 'centimeters' | 'pinch' | 'milliliters' | 'liters' | 'cups' | 'ounces' | 'pounds' | 'slices' | 'cloves' | 'bunches' | 'sticks' | 'cans' | 'packages' | 'bag' | 'quarts' | 'gallons' | 'pints';

type IngredientLine = { quantity: number; unit: Unit };

type IngredientsByServings = Record<string, Record<string, IngredientLine>>;
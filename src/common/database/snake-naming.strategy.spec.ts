import { SnakeNamingStrategy, snakeCase } from './snake-naming.strategy';

describe('SnakeNamingStrategy', () => {
  const ns = new SnakeNamingStrategy();

  it.each([
    ['id', 'id'],
    ['cookingTime', 'cooking_time'],
    ['mealPlanId', 'meal_plan_id'],
    ['emailVerified', 'email_verified'],
  ])('snakeCase(%s) = %s', (input, expected) => {
    expect(snakeCase(input)).toBe(expected);
  });

  it('derives column names from the property', () => {
    expect(ns.columnName('weekStartDay', undefined, [])).toBe('week_start_day');
  });

  it('keeps an explicit column name', () => {
    expect(ns.columnName('weekStartDay', 'custom', [])).toBe('custom');
  });

  it('derives join column names in snake_case', () => {
    expect(ns.joinColumnName('mealPlan', 'id')).toBe('meal_plan_id');
  });
});

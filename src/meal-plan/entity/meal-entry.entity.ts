import {
  BeforeInsert,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryColumn,
  type Relation,
} from 'typeorm';
import { TimestampedEntity } from '@common/entity/timestamped.entity';
import { ulid } from 'ulid';
import { MealPlan } from './meal-plan.entity';

/** One dish placed in a cell of the grid (date + slot label). A cell can hold several entries. */
@Entity('torii_meal_plan_entry')
export class MealPlanEntry extends TimestampedEntity {
  @PrimaryColumn({ type: 'char', length: 26 })
  id!: string;

  @Column({ type: 'char', length: 26 })
  mealPlanId!: string;

  /**
   * Calendar date as 'YYYY-MM-DD' (PostgreSQL date, returned as a string).
   * Second column of the primary key, so the table can be partitioned by date later.
   * Because it is part of the key, changing it with save() inserts a new row: to move
   * an entry to another day, use update() with the old date in the condition.
   */
  @PrimaryColumn({ type: 'date' })
  mealDate!: string;

  /**
   * Copy of the slot label taken when the entry is created. Pick it from
   * MealPlan.slots in the application to avoid typos.
   */
  @Column({ type: 'text' })
  slotLabel!: string;

  /** Name of the dish. */
  @Column({ type: 'text' })
  label!: string;

  /** Number of people the dish is planned for. */
  @Column({ type: 'integer', default: 1 })
  servings!: number;

  @ManyToOne(() => MealPlan, (plan) => plan.entries, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'mealPlanId' })
  mealPlan!: Relation<MealPlan>;

  @BeforeInsert()
  setId(): void {
    if (!this.id) this.id = ulid();
  }
}
import {
  BeforeInsert,
  Column,
  Entity,
  JoinColumn,
  OneToMany,
  OneToOne,
  PrimaryColumn,
  type Relation,
} from 'typeorm';
import { TimestampedEntity } from '@common/entity/timestamped.entity';
import { ulid } from 'ulid';
import { Home } from '@home/entity/home.entity';
import { MealPlanEntry } from './meal-entry.entity';

/** One row of the weekly grid. The array order does not matter: rows are shown by position. */
export interface MealSlotDefinition {
  position: number;
  label: string;
}

@Entity('torii_meal_plan')
export class MealPlan extends TimestampedEntity {
  @PrimaryColumn({ type: 'char', length: 26 })
  id!: string;

  /** One meal plan per home: the @OneToOne join column below already makes it unique. */
  @Column({ type: 'char', length: 26 })
  homeId!: string;

  /** First day of the displayed week, ISO numbering: 1 = Monday ... 7 = Sunday. */
  @Column({ type: 'smallint', default: 1 })
  weekStartDay!: number;

  @OneToOne(() => Home, (home) => home.mealPlan, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'homeId' })
  home!: Relation<Home>;

  /**
   * Rows of the grid, stored as JSON. The application fills the defaults at creation
   * and keeps positions unique (the database cannot check that inside the JSON).
   */
  @Column({ type: 'jsonb', default: () => "'[]'" })
  slots!: MealSlotDefinition[];

  @OneToMany(() => MealPlanEntry, (entry) => entry.mealPlan)
  entries!: MealPlanEntry[];

  @BeforeInsert()
  setId(): void {
    if (!this.id) this.id = ulid();
  }
}
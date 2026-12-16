import {
  BeforeInsert,
  Column,
  Entity,
  OneToMany,
  OneToOne,
  PrimaryColumn,
  type Relation,
} from 'typeorm';
import { TimestampedEntity } from '@common/entity/timestamped.entity';
import { ulid } from 'ulid';
import { HomeUser } from './home-user.entity';
import { MealPlan } from '@meal-plan/entity/meal-plan.entity';

@Entity('torii_home')
export class Home extends TimestampedEntity {
  @PrimaryColumn({ type: 'char', length: 26 })
  id!: string;

  /** Display name of the home. Not unique: two homes may share a name. */
  @Column({ type: 'text' })
  name!: string;

  /** Optional free text describing the home. */
  @Column({ type: 'text', nullable: true })
  description!: string | null;

  @OneToMany(() => HomeUser, (membership) => membership.home)
  memberships!: HomeUser[];

  /** Inverse side: the foreign key lives in torii_meal_plan. */
  @OneToOne(() => MealPlan, (plan) => plan.home)
  mealPlan!: Relation<MealPlan> | null;

  @BeforeInsert()
  setId(): void {
    if (!this.id) this.id = ulid();
  }
}
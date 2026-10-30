import { Entity, Column, PrimaryColumn } from 'typeorm';
import { ulid } from 'ulid';
import { CreateRecipeDto } from '../dto';

@Entity()
export class Recipe {

  @PrimaryColumn()
  id: string;

  @Column()
  name!: string;

  @Column({ nullable: true })
  description?: string;

  @Column({type: 'simple-json'})
  ingredients: Record<string, { quantity: number; unit: 'grams' | 'piece' }>;

  @Column({type: 'simple-json', nullable: true})
  steps?: Record<string, string>;

  @Column({ type: 'int', nullable: true })
  cookingTime?: number;

  @Column({ type: 'int', nullable: true })
  servings?: number;

  @Column({ type: 'timestamptz' })
  createdAt: Date;

  @Column({ type: 'timestamptz', nullable: true })
  updatedAt: Date;

  constructor(props: Recipe) {
    Object.assign(this, props);
  }

  static fromDto(dto: CreateRecipeDto): Recipe {
    return new Recipe({
      id: ulid(),
      ...dto,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

}
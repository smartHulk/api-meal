import { BeforeInsert, BeforeUpdate, Column } from 'typeorm';

/**
 * Base class that owns the two audit dates and the hooks that fill them.
 * Every entity extends it, so the rule lives in one place.
 *
 * Hooks run only for saves of an entity instance (repository.save(entity)).
 * They do NOT run for repository.update(), query builder updates, or raw SQL:
 * in those cases set updatedAt yourself.
 */
export abstract class TimestampedEntity {
  @Column({ type: 'timestamptz' })
  createdAt!: Date;

  @Column({ type: 'timestamptz' })
  updatedAt!: Date;

  @BeforeInsert()
  setTimestampsOnInsert(): void {
    const now = new Date();
    // `??=` keeps a value set explicitly (imports, seeds, tests).
    this.createdAt ??= now;
    this.updatedAt ??= this.createdAt;
  }

  @BeforeUpdate()
  refreshUpdatedAt(): void {
    this.updatedAt = new Date();
  }
}
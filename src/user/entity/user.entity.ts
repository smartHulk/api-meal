import {
  BeforeInsert,
  Column,
  Entity,
  OneToMany,
  PrimaryColumn,
} from 'typeorm';
import { ulid } from 'ulid';
import { TimestampedEntity } from '@common/entity/timestamped.entity';
import { HomeUser } from '@home/entity/home-user.entity';
import type { Role, UserInterface } from './user.interface';

@Entity('torii_user')
export class User extends TimestampedEntity implements UserInterface {
  @PrimaryColumn({ type: 'char', length: 26 })
  id!: string;

  @Column({ type: 'text', unique: true })
  email!: string;

  @Column({ type: 'simple-array' })
  roles!: Role[];

  @Column({ type: 'text' })
  alias: string;

  /** Hash only (argon2id or bcrypt), never the plain password. */
  @Column({ type: 'text', select: false })
  password!: string;

  @OneToMany(() => HomeUser, (membership) => membership.user)
  memberships!: HomeUser[];

  @Column({ default: false })
  emailVerified: boolean = false;

  @BeforeInsert()
  setId(): void {
    if (!this.id) this.id = ulid();
  }
}
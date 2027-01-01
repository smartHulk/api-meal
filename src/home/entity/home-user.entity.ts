import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryColumn,
  type Relation,
} from 'typeorm';
import { TimestampedEntity } from '@common/entity/timestamped.entity';
import { Home } from './home.entity';
import { User } from '@user/entity/user.entity';

/** Status of a user inside one given home. */
export enum HomeRole {
  Admin = 'admin',
  Member = 'member',
}

/** Join table between homes and users (many-to-many). */
@Entity('torii_home_user')
export class HomeUser extends TimestampedEntity {
  @PrimaryColumn({ type: 'char', length: 26 })
  homeId!: string;

  @PrimaryColumn({ type: 'char', length: 26 })
  userId!: string;

  @Column({ type: 'text', default: HomeRole.Member })
  homeRole!: HomeRole;

  @ManyToOne(() => Home, (home) => home.memberships, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'homeId' })
  home!: Relation<Home>;

  @ManyToOne(() => User, (user) => user.memberships, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user!: Relation<User>;
}
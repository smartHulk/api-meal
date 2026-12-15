import { Entity, Column, PrimaryColumn } from 'typeorm';
import { ulid } from 'ulid';
import type { Role, UserInterface } from './user.interface';

@Entity()
export class User implements UserInterface {

  @PrimaryColumn()
  id: string;

  @Column()
  email!: string;

  @Column()
  alias: string;

  @Column({ default: false })
  emailVerified: boolean = false;

  @Column()
  password!: string;

  @Column('simple-array')
  roles: Role[];

}
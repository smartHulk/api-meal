
export type Role = 'customer' | 'staff' | 'admin';

export interface UserInterface {
  id: string;
  email: string;
  password: string;
  /** Whether the owner proved the address to us, e.g. by using a magic link. */
  emailVerified: boolean;
  roles: Role[];
}

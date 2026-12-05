import type { Prisma, User } from '@prisma/client';

type PublicUser = Pick<User, 'id' | 'nombre' | 'email' | 'rol' | 'activo'>;

export interface UserAdminRepository {
  search(where: Prisma.UserWhereInput): Promise<PublicUser[]>;
  detail(where: Prisma.UserWhereInput): Promise<PublicUser>;
  create(data: Prisma.UserUncheckedCreateInput): Promise<PublicUser>;
  update(id: string, data: Prisma.UserUncheckedUpdateInput): Promise<PublicUser>;
  remove(id: string): Promise<void>;
}

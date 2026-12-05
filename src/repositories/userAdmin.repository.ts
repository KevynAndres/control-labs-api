import { Prisma } from '@prisma/client';
import { prisma } from '../db/prisma';

const publicUser = { id: true, nombre: true, email: true, rol: true, activo: true } as const;

export const userAdminRepository = {
  search(where: Prisma.UserWhereInput) {
    return prisma.user.findMany({ where, select: publicUser, orderBy: { id: 'asc' } });
  },
  detail(where: Prisma.UserWhereInput) {
    return prisma.user.findFirstOrThrow({ where, select: publicUser });
  },
  create(data: Prisma.UserUncheckedCreateInput) {
    return prisma.user.create({ data, select: publicUser });
  },
  update(id: string, data: Prisma.UserUncheckedUpdateInput) {
    return prisma.user.update({ where: { id }, data, select: publicUser });
  },
  remove(id: string) {
    return prisma.user.delete({ where: { id } });
  }
};

import type { UserAdminRepository } from './userAdmin.repository';
import { prisma } from '../db/prisma';

const publicUser = { id: true, nombre: true, email: true, rol: true, activo: true } as const;

export const userAdminRepository: UserAdminRepository = {
  search(where) {
    return prisma.user.findMany({ where, select: publicUser, orderBy: { id: 'asc' } });
  },
  detail(where) {
    return prisma.user.findFirstOrThrow({ where, select: publicUser });
  },
  create(data) {
    return prisma.user.create({ data, select: publicUser });
  },
  update(id, data) {
    return prisma.user.update({ where: { id }, data, select: publicUser });
  },
  async remove(id) {
    await prisma.user.delete({ where: { id } });
  }
};

import { Prisma } from '@prisma/client';
import { prisma } from '../db/prisma';

export const roomRepository = {
  search(where: Prisma.RoomWhereInput) {
    return prisma.room.findMany({ where, orderBy: { id: 'asc' } });
  },
  detail(where: Prisma.RoomWhereInput) {
    return prisma.room.findFirstOrThrow({ where });
  },
  create(data: Prisma.RoomUncheckedCreateInput) {
    return prisma.room.create({ data });
  },
  update(id: string, data: Prisma.RoomUncheckedUpdateInput) {
    return prisma.room.update({ where: { id }, data });
  },
  remove(id: string) {
    return prisma.room.delete({ where: { id } });
  }
};

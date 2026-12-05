import type { RoomRepository } from './room.repository';
import { prisma } from '../db/prisma';

export const roomRepository: RoomRepository = {
  search(where) {
    return prisma.room.findMany({ where, orderBy: { id: 'asc' } });
  },
  detail(where) {
    return prisma.room.findFirstOrThrow({ where });
  },
  create(data) {
    return prisma.room.create({ data });
  },
  update(id, data) {
    return prisma.room.update({ where: { id }, data });
  },
  async remove(id) {
    await prisma.room.delete({ where: { id } });
  }
};

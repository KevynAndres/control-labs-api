import type { EquipmentRepository } from './equipment.repository';
import { prisma } from '../db/prisma';

export const equipmentRepository: EquipmentRepository = {
  search(where) {
    return prisma.equipment.findMany({ where, orderBy: { id: 'asc' } });
  },
  detail(where) {
    return prisma.equipment.findFirstOrThrow({ where });
  },
  create(data) {
    return prisma.equipment.create({ data });
  },
  update(id, data) {
    return prisma.equipment.update({ where: { id }, data });
  },
  async remove(id) {
    await prisma.equipment.delete({ where: { id } });
  }
};

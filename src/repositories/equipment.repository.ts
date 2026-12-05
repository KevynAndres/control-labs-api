import { Prisma } from '@prisma/client';
import { prisma } from '../db/prisma';

export const equipmentRepository = {
  search(where: Prisma.EquipmentWhereInput) {
    return prisma.equipment.findMany({ where, orderBy: { id: 'asc' } });
  },
  detail(where: Prisma.EquipmentWhereInput) {
    return prisma.equipment.findFirstOrThrow({ where });
  },
  create(data: Prisma.EquipmentUncheckedCreateInput) {
    return prisma.equipment.create({ data });
  },
  update(id: string, data: Prisma.EquipmentUncheckedUpdateInput) {
    return prisma.equipment.update({ where: { id }, data });
  },
  remove(id: string) {
    return prisma.equipment.delete({ where: { id } });
  }
};

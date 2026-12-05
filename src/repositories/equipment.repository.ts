import type { Prisma, Equipment } from '@prisma/client';

export interface EquipmentRepository {
  search(where: Prisma.EquipmentWhereInput): Promise<Equipment[]>;
  detail(where: Prisma.EquipmentWhereInput): Promise<Equipment>;
  create(data: Prisma.EquipmentUncheckedCreateInput): Promise<Equipment>;
  update(id: string, data: Prisma.EquipmentUncheckedUpdateInput): Promise<Equipment>;
  remove(id: string): Promise<void>;
}

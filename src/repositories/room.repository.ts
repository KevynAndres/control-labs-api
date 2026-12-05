import type { Prisma, Room } from '@prisma/client';

export interface RoomRepository {
  search(where: Prisma.RoomWhereInput): Promise<Room[]>;
  detail(where: Prisma.RoomWhereInput): Promise<Room>;
  create(data: Prisma.RoomUncheckedCreateInput): Promise<Room>;
  update(id: string, data: Prisma.RoomUncheckedUpdateInput): Promise<Room>;
  remove(id: string): Promise<void>;
}

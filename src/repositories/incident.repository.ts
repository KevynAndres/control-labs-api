import type { Prisma, Incident } from '@prisma/client';

export interface IncidentRepository {
  search(where: Prisma.IncidentWhereInput): Promise<Incident[]>;
  detail(where: Prisma.IncidentWhereInput): Promise<Incident>;
  create(data: Prisma.IncidentUncheckedCreateInput): Promise<Incident>;
  update(id: bigint, data: Prisma.IncidentUncheckedUpdateInput): Promise<Incident>;
  remove(id: bigint): Promise<void>;
}

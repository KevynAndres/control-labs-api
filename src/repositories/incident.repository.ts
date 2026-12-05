import { Prisma } from '@prisma/client';
import { prisma } from '../db/prisma';

export const incidentRepository = {
  search(where: Prisma.IncidentWhereInput) {
    return prisma.incident.findMany({ where, orderBy: { id: 'asc' } });
  },
  detail(where: Prisma.IncidentWhereInput) {
    return prisma.incident.findFirstOrThrow({ where });
  },
  create(data: Prisma.IncidentUncheckedCreateInput) {
    return prisma.incident.create({ data });
  },
  update(id: bigint, data: Prisma.IncidentUncheckedUpdateInput) {
    return prisma.incident.update({ where: { id }, data });
  },
  remove(id: bigint) {
    return prisma.incident.delete({ where: { id } });
  }
};

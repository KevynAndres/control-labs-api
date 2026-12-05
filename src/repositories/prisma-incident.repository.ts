import type { IncidentRepository } from './incident.repository';
import { prisma } from '../db/prisma';

export const incidentRepository: IncidentRepository = {
  search(where) {
    return prisma.incident.findMany({ where, orderBy: { id: 'asc' } });
  },
  detail(where) {
    return prisma.incident.findFirstOrThrow({ where });
  },
  create(data) {
    return prisma.incident.create({ data });
  },
  update(id, data) {
    return prisma.incident.update({ where: { id }, data });
  },
  async remove(id) {
    await prisma.incident.delete({ where: { id } });
  }
};

import { incidentRepository } from '../repositories/prisma-incident.repository';
import type { z } from 'zod';
import type { incidentFilter, incidentInput, incidentUpdate } from '../dtos/catalog.dto';
import type { AuthenticatedUser } from '../auth/authenticated-user';

function visibleIncidents(user: AuthenticatedUser) {
  return user.rol === 'ADMIN' ? {} : { reportedBy: user.id };
}

export const incidentService = {
  search(filters: z.infer<typeof incidentFilter>, user: AuthenticatedUser) {
    return incidentRepository.search({ ...filters, ...visibleIncidents(user) });
  },
  getById(id: bigint, user: AuthenticatedUser) {
    return incidentRepository.detail({ id, ...visibleIncidents(user) });
  },
  create(input: z.infer<typeof incidentInput>, user: AuthenticatedUser) {
    return incidentRepository.create({ ...input, reportedBy: user.id });
  },
  update(id: bigint, input: z.infer<typeof incidentUpdate>) {
    return incidentRepository.update(id, input);
  },
  remove(id: bigint) {
    return incidentRepository.remove(id);
  }
};

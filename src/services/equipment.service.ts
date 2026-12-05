import { equipmentRepository } from '../repositories/prisma-equipment.repository';
import type { z } from 'zod';
import type { equipmentFilter, equipmentInput } from '../dtos/catalog.dto';

export const equipmentService = {
  search(filters: z.infer<typeof equipmentFilter>) {
    return equipmentRepository.search(filters);
  },
  getById(id: string) {
    return equipmentRepository.detail({ id });
  },
  create(input: z.infer<typeof equipmentInput>) {
    return equipmentRepository.create(input);
  },
  update(id: string, input: Partial<z.infer<typeof equipmentInput>>) {
    return equipmentRepository.update(id, input);
  },
  remove(id: string) {
    return equipmentRepository.remove(id);
  }
};

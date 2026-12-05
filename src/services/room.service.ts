import { roomRepository } from '../repositories/prisma-room.repository';
import type { z } from 'zod';
import type { roomFilter, roomInput } from '../dtos/catalog.dto';

export const roomService = {
  search(filters: z.infer<typeof roomFilter>) {
    return roomRepository.search(filters);
  },
  getById(id: string) {
    return roomRepository.detail({ id });
  },
  create(input: z.infer<typeof roomInput>) {
    return roomRepository.create(input);
  },
  update(id: string, input: Partial<z.infer<typeof roomInput>>) {
    return roomRepository.update(id, input);
  },
  remove(id: string) {
    return roomRepository.remove(id);
  }
};

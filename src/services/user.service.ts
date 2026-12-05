import { userAdminRepository } from '../repositories/prisma-user-admin.repository';
import type { z } from 'zod';
import type { userFilter, userInput } from '../dtos/catalog.dto';
import bcrypt from 'bcryptjs';

async function createUser(input: z.infer<typeof userInput>) {
  const { password, ...profile } = input;
  return userAdminRepository.create({ ...profile, passwordHash: await bcrypt.hash(password, 10) });
}

async function updateUser(id: string, input: Partial<z.infer<typeof userInput>>) {
  const { password, ...profile } = input;
  const passwordHash = password === undefined ? undefined : await bcrypt.hash(password, 10);
  return userAdminRepository.update(id, { ...profile, passwordHash });
}

export const userService = {
  search(filters: z.infer<typeof userFilter>) {
    return userAdminRepository.search(filters);
  },
  getById(id: string) {
    return userAdminRepository.detail({ id });
  },
  create: createUser,
  update: updateUser,
  inactivate(id: string) {
    return updateUser(id, { activo: false });
  },
  remove(id: string) {
    return userAdminRepository.remove(id);
  }
};

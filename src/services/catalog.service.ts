import { userAdminRepository } from '../repositories/userAdmin.repository';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { prisma } from '../db/prisma';
import { userInput } from '../dtos/catalog.dto';
import { AuthenticatedUser } from '../auth/authenticated-user';
import { DomainError } from '../errors/domain.error';



export async function createUser(input: z.infer<typeof userInput>) {
  const { password, ...profile } = input;
  return userAdminRepository.create({ ...profile, passwordHash: await bcrypt.hash(password, 10) });
}

export async function updateUser(id: string, input: Partial<z.infer<typeof userInput>>) {
  const { password, ...profile } = input;
  const passwordHash = password === undefined ? undefined : await bcrypt.hash(password, 10);
  return userAdminRepository.update(id, { ...profile, passwordHash });
}

export function visibleIncidents(user: AuthenticatedUser) {
  return user.rol === 'ADMIN' ? {} : { reportedBy: user.id };
}

export async function deletePendingLoan(id: bigint) {
  const result = await prisma.loan.deleteMany({ where: { id, estado: 'PENDIENTE_APROBACION' } });
  if (result.count) return;
  if (await prisma.loan.findUnique({ where: { id }, select: { id: true } })) {
    throw new DomainError('CONFLICT', 'Solo se pueden eliminar préstamos pendientes.');
  }
  throw new DomainError('NOT_FOUND', 'El préstamo no existe.');
}

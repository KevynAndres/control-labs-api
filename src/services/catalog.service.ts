import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { prisma } from '../db/prisma';
import { userInput } from '../dtos/catalog.dto';
import { AuthenticatedUser } from '../auth/authenticated-user';
import { DomainError } from '../errors/domain.error';

export const publicUser = { id: true, nombre: true, email: true, rol: true, activo: true } as const;

export async function createUser(input: z.infer<typeof userInput>) {
  const { password, ...profile } = input;
  return prisma.user.create({ data: { ...profile, passwordHash: await bcrypt.hash(password, 10) }, select: publicUser });
}

export async function updateUser(id: string, input: Partial<z.infer<typeof userInput>>) {
  const { password, ...profile } = input;
  const passwordHash = password === undefined ? undefined : await bcrypt.hash(password, 10);
  return prisma.user.update({ where: { id }, data: { ...profile, passwordHash }, select: publicUser });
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

import { prisma } from '../db/prisma';
import { DomainError } from '../errors/domain.error';

export async function deletePendingLoan(id: bigint) {
  const result = await prisma.loan.deleteMany({ where: { id, estado: 'PENDIENTE_APROBACION' } });
  if (result.count) return;
  if (await prisma.loan.findUnique({ where: { id }, select: { id: true } })) {
    throw new DomainError('CONFLICT', 'Solo se pueden eliminar préstamos pendientes.');
  }
  throw new DomainError('NOT_FOUND', 'El préstamo no existe.');
}

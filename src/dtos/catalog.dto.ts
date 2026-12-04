import { z } from 'zod';

export const uuid = z.guid();
export const numberId = z.string().regex(/^[1-9]\d{0,18}$/).transform(BigInt)
  .refine(id => id <= 9223372036854775807n);
const label = (max: number) => z.string().trim().min(1).max(max);
const role = z.enum(['GUARDA', 'ADMIN', 'INSTRUCTOR']);
const roomStatus = z.enum(['OPERATIVO', 'MANTENIMIENTO', 'INACTIVO']);
const equipmentStatus = z.enum(['OPERATIVO', 'MANTENIMIENTO', 'FUERA_DE_SERVICIO']);
const equipmentType = z.enum(['COMPUTADOR', 'MOUSE', 'TECLADO', 'CARGADOR', 'TELEVISOR', 'CONTROL_TV']);
const incidentStatus = z.enum(['PENDIENTE', 'EN_PROCESO', 'RESUELTA']);
const priority = z.enum(['BAJA', 'MEDIA', 'ALTA']);

export const roomInput = z.strictObject({
  nombre: label(100), bloque: label(50), capacidadPcs: z.int().min(0).max(2147483647),
  estado: roomStatus.optional()
});
export const equipmentInput = z.strictObject({
  placaSena: label(50), codigoActivo: label(100), tipo: equipmentType, roomId: uuid,
  estado: equipmentStatus.optional()
});
export const incidentInput = z.strictObject({
  equipmentId: uuid, descripcion: label(10000), prioridad: priority
});
export const incidentUpdate = z.strictObject({ estado: incidentStatus });
export const userInput = z.strictObject({
  nombre: label(150), email: z.email().max(255).toLowerCase(), rol: role,
  password: z.string().min(1).refine(value => Buffer.byteLength(value) <= 72),
  activo: z.boolean().optional()
});
export const userFilter = z.strictObject({
  rol: role.optional(), activo: z.enum(['true','false']).transform(v => v === 'true').optional(),
  email: z.email().toLowerCase().optional()
});
export const roomFilter = roomInput.pick({ bloque: true, estado: true, nombre: true }).partial();
export const equipmentFilter = equipmentInput.pick({ roomId: true, tipo: true, estado: true }).partial();
export const incidentFilter = z.strictObject({
  equipmentId: uuid.optional(), estado: incidentStatus.optional(), prioridad: priority.optional()
});
export const hasChanges = (data: object) => Object.keys(data).length > 0;

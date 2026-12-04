import bcrypt from 'bcryptjs';
import { prisma } from '../src/db/prisma';

async function prepare() {
  const password = process.env.DEMO_PASSWORD;
  if (!password || Buffer.byteLength(password) > 72) throw new Error('Define DEMO_PASSWORD (1 a 72 bytes).');
  const passwordHash = await bcrypt.hash(password, 10);
  const ids = ['a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380b22', 'c2eebc99-9c0b-4ef8-bb6d-6bb9bd380c33'];
  const result = await prisma.user.updateMany({ where: { id: { in: ids }, passwordHash: null }, data: { passwordHash } });
  console.log('Cuentas de ejemplo inicializadas:', result.count);
}
prepare().catch(error => { console.error(error.message); process.exitCode = 1; }).finally(() => prisma.$disconnect());

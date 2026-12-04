import { Router } from 'express';
import { prisma } from '../db/prisma';
import { authenticate, authorize } from '../middlewares/auth.middleware';
import { uuid, equipmentInput, equipmentFilter, hasChanges } from '../dtos/catalog.dto';

const router = Router();
router.use(authenticate);

router.get('/search', async (req, res) => {
  const filters = equipmentFilter.parse(req.query);
  const data = await prisma.equipment.findMany({ where: { ...filters }, orderBy: { id: 'asc' } });
  res.json({ success: true, data });
});

router.get('/:id', async (req, res) => {
  const id = uuid.parse(req.params.id);
  const data = await prisma.equipment.findFirstOrThrow({ where: { id } });
  res.json({ success: true, data });
});

router.post('/', authorize('ADMIN'), async (req, res) => {
  const input = equipmentInput.parse(req.body);
  const data = await prisma.equipment.create({ data: input });
  res.status(201).json({ success: true, data });
});

router.patch('/:id', authorize('ADMIN'), async (req, res) => {
  const id = uuid.parse(req.params.id);
  const input = equipmentInput.partial().refine(hasChanges).parse(req.body);
  const data = await prisma.equipment.update({ where: { id }, data: input });
  res.json({ success: true, data });
});

router.delete('/:id', authorize('ADMIN'), async (req, res) => {
  const id = uuid.parse(req.params.id);
  await prisma.equipment.delete({ where: { id } });
  res.sendStatus(204);
});

export default router;

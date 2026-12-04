import { Router } from 'express';
import { prisma } from '../db/prisma';
import { authenticate, authorize } from '../middlewares/auth.middleware';
import { uuid, roomInput, roomFilter, hasChanges } from '../dtos/catalog.dto';

const router = Router();
router.use(authenticate);

router.get('/search', async (req, res) => {
  const filters = roomFilter.parse(req.query);
  const data = await prisma.room.findMany({ where: { ...filters }, orderBy: { id: 'asc' } });
  res.json({ success: true, data });
});

router.get('/:id', async (req, res) => {
  const id = uuid.parse(req.params.id);
  const data = await prisma.room.findFirstOrThrow({ where: { id } });
  res.json({ success: true, data });
});

router.post('/', authorize('ADMIN'), async (req, res) => {
  const input = roomInput.parse(req.body);
  const data = await prisma.room.create({ data: input });
  res.status(201).json({ success: true, data });
});

router.patch('/:id', authorize('ADMIN'), async (req, res) => {
  const id = uuid.parse(req.params.id);
  const input = roomInput.partial().refine(hasChanges).parse(req.body);
  const data = await prisma.room.update({ where: { id }, data: input });
  res.json({ success: true, data });
});

router.delete('/:id', authorize('ADMIN'), async (req, res) => {
  const id = uuid.parse(req.params.id);
  await prisma.room.delete({ where: { id } });
  res.sendStatus(204);
});

export default router;

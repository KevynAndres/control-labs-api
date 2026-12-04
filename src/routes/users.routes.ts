import { Router } from 'express';
import { prisma } from '../db/prisma';
import { authenticate, authorize } from '../middlewares/auth.middleware';
import { uuid, userInput, userFilter, hasChanges } from '../dtos/catalog.dto';
import { createUser, updateUser, publicUser } from '../services/catalog.service';

const router = Router();
router.use(authenticate, authorize('ADMIN'));

router.get('/search', async (req, res) => {
  const filters = userFilter.parse(req.query);
  const data = await prisma.user.findMany({ where: { ...filters }, select: publicUser, orderBy: { id: 'asc' } });
  res.json({ success: true, data });
});

router.get('/:id', async (req, res) => {
  const id = uuid.parse(req.params.id);
  const data = await prisma.user.findFirstOrThrow({ where: { id }, select: publicUser });
  res.json({ success: true, data });
});

router.post('/', async (req, res) => {
  const input = userInput.parse(req.body);
  const data = await createUser(input);
  res.status(201).json({ success: true, data });
});

router.patch('/:id', async (req, res) => {
  const id = uuid.parse(req.params.id);
  const input = userInput.partial().refine(hasChanges).parse(req.body);
  const data = await updateUser(id, input);
  res.json({ success: true, data });
});

router.delete('/:id', async (req, res) => {
  const id = uuid.parse(req.params.id);
  await prisma.user.delete({ where: { id } });
  res.sendStatus(204);
});

router.put('/:id/inactivate', async (req, res) => {
  const id = uuid.parse(req.params.id);
  const data = await updateUser(id, { activo: false });
  res.json({ success: true, data });
});

export default router;

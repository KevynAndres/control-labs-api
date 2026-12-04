import { Router } from 'express';
import { prisma } from '../db/prisma';
import { authenticate, authorize } from '../middlewares/auth.middleware';
import { numberId, incidentInput, incidentFilter, incidentUpdate } from '../dtos/catalog.dto';
import { visibleIncidents } from '../services/catalog.service';

const router = Router();
router.use(authenticate);

router.get('/search', async (req, res) => {
  const filters = incidentFilter.parse(req.query);
  const data = await prisma.incident.findMany({ where: { ...filters, ...visibleIncidents(req.user!) }, orderBy: { id: 'asc' } });
  res.json({ success: true, data });
});

router.get('/:id', async (req, res) => {
  const id = numberId.parse(req.params.id);
  const data = await prisma.incident.findFirstOrThrow({ where: { id, ...visibleIncidents(req.user!) } });
  res.json({ success: true, data });
});

router.post('/', async (req, res) => {
  const input = incidentInput.parse(req.body);
  const data = await prisma.incident.create({ data: { ...input, reportedBy: req.user!.id } });
  res.status(201).json({ success: true, data });
});

router.patch('/:id', authorize('ADMIN'), async (req, res) => {
  const id = numberId.parse(req.params.id);
  const input = incidentUpdate.parse(req.body);
  const data = await prisma.incident.update({ where: { id }, data: input });
  res.json({ success: true, data });
});

router.delete('/:id', authorize('ADMIN'), async (req, res) => {
  const id = numberId.parse(req.params.id);
  await prisma.incident.delete({ where: { id } });
  res.sendStatus(204);
});

export default router;

import { Router } from 'express';
import { incidentService } from '../services/incident.service';
import { authenticate, authorize } from '../middlewares/auth.middleware';
import { validateIncidentId, validateIncidentSearch, validateIncidentCreate, validateIncidentUpdate } from '../middlewares/validateIncident.middleware';

const router = Router();
router.use(authenticate);

router.get('/search', validateIncidentSearch, async (req, res) => {
  const filters = res.locals.query;
  const data = await incidentService.search(filters, req.user!);
  res.json({ success: true, data });
});

router.get('/:id', validateIncidentId, async (req, res) => {
  const id = res.locals.id;
  const data = await incidentService.getById(id, req.user!);
  res.json({ success: true, data });
});

router.post('/', validateIncidentCreate, async (req, res) => {
  const input = res.locals.body;
  const data = await incidentService.create(input, req.user!);
  res.status(201).json({ success: true, data });
});

router.patch('/:id', authorize('ADMIN'), validateIncidentId, validateIncidentUpdate, async (req, res) => {
  const id = res.locals.id;
  const input = res.locals.body;
  const data = await incidentService.update(id, input);
  res.json({ success: true, data });
});

router.delete('/:id', authorize('ADMIN'), validateIncidentId, async (req, res) => {
  const id = res.locals.id;
  await incidentService.remove(id);
  res.sendStatus(204);
});

export default router;

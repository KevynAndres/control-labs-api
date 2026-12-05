import { Router } from 'express';
import { incidentRepository } from '../repositories/incident.repository';
import { authenticate, authorize } from '../middlewares/auth.middleware';
import { validateIncidentId, validateIncidentSearch, validateIncidentCreate, validateIncidentUpdate } from '../middlewares/validateIncident.middleware';
import { visibleIncidents } from '../services/catalog.service';

const router = Router();
router.use(authenticate);

router.get('/search', validateIncidentSearch, async (req, res) => {
  const filters = res.locals.query;
  const data = await incidentRepository.search({ ...filters, ...visibleIncidents(req.user!) });
  res.json({ success: true, data });
});

router.get('/:id', validateIncidentId, async (req, res) => {
  const id = res.locals.id;
  const data = await incidentRepository.detail({ id, ...visibleIncidents(req.user!) });
  res.json({ success: true, data });
});

router.post('/', validateIncidentCreate, async (req, res) => {
  const input = res.locals.body;
  const data = await incidentRepository.create({ ...input, reportedBy: req.user!.id });
  res.status(201).json({ success: true, data });
});

router.patch('/:id', authorize('ADMIN'), validateIncidentId, validateIncidentUpdate, async (req, res) => {
  const id = res.locals.id;
  const input = res.locals.body;
  const data = await incidentRepository.update(id, input);
  res.json({ success: true, data });
});

router.delete('/:id', authorize('ADMIN'), validateIncidentId, async (req, res) => {
  const id = res.locals.id;
  await incidentRepository.remove(id);
  res.sendStatus(204);
});

export default router;

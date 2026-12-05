import { Router } from 'express';
import { IncidentController } from '../controllers/incident.controller';
import { authenticate, authorize } from '../middlewares/auth.middleware';
import { validateIncidentId, validateIncidentSearch, validateIncidentCreate, validateIncidentUpdate } from '../middlewares/validateIncident.middleware';

const router = Router();
router.use(authenticate);

router.get('/search', validateIncidentSearch, IncidentController.search);

router.get('/:id', validateIncidentId, IncidentController.getById);

router.post('/', validateIncidentCreate, IncidentController.create);

router.patch('/:id', authorize('ADMIN'), validateIncidentId, validateIncidentUpdate, IncidentController.update);

router.delete('/:id', authorize('ADMIN'), validateIncidentId, IncidentController.remove);

export default router;

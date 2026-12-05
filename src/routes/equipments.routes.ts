import { Router } from 'express';
import { equipmentService } from '../services/equipment.service';
import { authenticate, authorize } from '../middlewares/auth.middleware';
import { validateEquipmentId, validateEquipmentSearch, validateEquipmentCreate, validateEquipmentUpdate } from '../middlewares/validateEquipment.middleware';

const router = Router();
router.use(authenticate);

router.get('/search', validateEquipmentSearch, async (req, res) => {
  const filters = res.locals.query;
  const data = await equipmentService.search(filters);
  res.json({ success: true, data });
});

router.get('/:id', validateEquipmentId, async (req, res) => {
  const id = res.locals.id;
  const data = await equipmentService.getById(id);
  res.json({ success: true, data });
});

router.post('/', authorize('ADMIN'), validateEquipmentCreate, async (req, res) => {
  const input = res.locals.body;
  const data = await equipmentService.create(input);
  res.status(201).json({ success: true, data });
});

router.patch('/:id', authorize('ADMIN'), validateEquipmentId, validateEquipmentUpdate, async (req, res) => {
  const id = res.locals.id;
  const input = res.locals.body;
  const data = await equipmentService.update(id, input);
  res.json({ success: true, data });
});

router.delete('/:id', authorize('ADMIN'), validateEquipmentId, async (req, res) => {
  const id = res.locals.id;
  await equipmentService.remove(id);
  res.sendStatus(204);
});

export default router;

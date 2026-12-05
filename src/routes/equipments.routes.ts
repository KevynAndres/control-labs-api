import { Router } from 'express';
import { EquipmentController } from '../controllers/equipment.controller';
import { authenticate, authorize } from '../middlewares/auth.middleware';
import { validateEquipmentId, validateEquipmentSearch, validateEquipmentCreate, validateEquipmentUpdate } from '../middlewares/validateEquipment.middleware';

const router = Router();
router.use(authenticate);

router.get('/search', validateEquipmentSearch, EquipmentController.search);

router.get('/:id', validateEquipmentId, EquipmentController.getById);

router.post('/', authorize('ADMIN'), validateEquipmentCreate, EquipmentController.create);

router.patch('/:id', authorize('ADMIN'), validateEquipmentId, validateEquipmentUpdate, EquipmentController.update);

router.delete('/:id', authorize('ADMIN'), validateEquipmentId, EquipmentController.remove);

export default router;

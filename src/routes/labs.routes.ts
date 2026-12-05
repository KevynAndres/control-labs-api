import { Router } from 'express';
import { RoomController } from '../controllers/room.controller';
import { authenticate, authorize } from '../middlewares/auth.middleware';
import { validateRoomId, validateRoomSearch, validateRoomCreate, validateRoomUpdate } from '../middlewares/validateRoom.middleware';

const router = Router();
router.use(authenticate);

router.get('/search', validateRoomSearch, RoomController.search);

router.get('/:id', validateRoomId, RoomController.getById);

router.post('/', authorize('ADMIN'), validateRoomCreate, RoomController.create);

router.patch('/:id', authorize('ADMIN'), validateRoomId, validateRoomUpdate, RoomController.update);

router.delete('/:id', authorize('ADMIN'), validateRoomId, RoomController.remove);

export default router;

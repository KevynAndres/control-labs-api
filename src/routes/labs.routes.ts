import { Router } from 'express';
import { roomRepository } from '../repositories/room.repository';
import { authenticate, authorize } from '../middlewares/auth.middleware';
import { validateRoomId, validateRoomSearch, validateRoomCreate, validateRoomUpdate } from '../middlewares/validateRoom.middleware';

const router = Router();
router.use(authenticate);

router.get('/search', validateRoomSearch, async (req, res) => {
  const filters = res.locals.query;
  const data = await roomRepository.search({ ...filters });
  res.json({ success: true, data });
});

router.get('/:id', validateRoomId, async (req, res) => {
  const id = res.locals.id;
  const data = await roomRepository.detail({ id });
  res.json({ success: true, data });
});

router.post('/', authorize('ADMIN'), validateRoomCreate, async (req, res) => {
  const input = res.locals.body;
  const data = await roomRepository.create(input);
  res.status(201).json({ success: true, data });
});

router.patch('/:id', authorize('ADMIN'), validateRoomId, validateRoomUpdate, async (req, res) => {
  const id = res.locals.id;
  const input = res.locals.body;
  const data = await roomRepository.update(id, input);
  res.json({ success: true, data });
});

router.delete('/:id', authorize('ADMIN'), validateRoomId, async (req, res) => {
  const id = res.locals.id;
  await roomRepository.remove(id);
  res.sendStatus(204);
});

export default router;

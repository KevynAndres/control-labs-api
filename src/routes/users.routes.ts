import { Router } from 'express';
import { userAdminRepository } from '../repositories/userAdmin.repository';
import { authenticate, authorize } from '../middlewares/auth.middleware';
import { validateUserId, validateUserSearch, validateUserCreate, validateUserUpdate } from '../middlewares/validateUser.middleware';
import { createUser, updateUser } from '../services/catalog.service';

const router = Router();
router.use(authenticate, authorize('ADMIN'));

router.get('/search', validateUserSearch, async (req, res) => {
  const filters = res.locals.query;
  const data = await userAdminRepository.search({ ...filters });
  res.json({ success: true, data });
});

router.get('/:id', validateUserId, async (req, res) => {
  const id = res.locals.id;
  const data = await userAdminRepository.detail({ id });
  res.json({ success: true, data });
});

router.post('/', validateUserCreate, async (req, res) => {
  const input = res.locals.body;
  const data = await createUser(input);
  res.status(201).json({ success: true, data });
});

router.patch('/:id', validateUserId, validateUserUpdate, async (req, res) => {
  const id = res.locals.id;
  const input = res.locals.body;
  const data = await updateUser(id, input);
  res.json({ success: true, data });
});

router.delete('/:id', validateUserId, async (req, res) => {
  const id = res.locals.id;
  await userAdminRepository.remove(id);
  res.sendStatus(204);
});

router.put('/:id/inactivate', validateUserId, async (req, res) => {
  const id = res.locals.id;
  const data = await updateUser(id, { activo: false });
  res.json({ success: true, data });
});

export default router;

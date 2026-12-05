import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import { authenticate, authorize } from '../middlewares/auth.middleware';
import { validateUserId, validateUserSearch, validateUserCreate, validateUserUpdate } from '../middlewares/validateUser.middleware';

const router = Router();
router.use(authenticate, authorize('ADMIN'));

router.get('/search', validateUserSearch, UserController.search);

router.get('/:id', validateUserId, UserController.getById);

router.post('/', validateUserCreate, UserController.create);

router.patch('/:id', validateUserId, validateUserUpdate, UserController.update);

router.delete('/:id', validateUserId, UserController.remove);

router.put('/:id/inactivate', validateUserId, UserController.inactivate);

export default router;

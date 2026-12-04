import incidents from './incidents.routes';
import users from './users.routes';
import equipments from './equipments.routes';
import labs from './labs.routes';
import { Router } from 'express';
import authRoutes from './auth.routes';
import loanRoutes from './loan.routes';

const router = Router();
router.use('/auth', authRoutes);
router.use('/loans', loanRoutes);

router.use('/labs', labs);
router.use('/equipments', equipments);
router.use('/users', users);
router.use('/incidents', incidents);
export default router;
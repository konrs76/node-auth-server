import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { checkOwnerMiddleware } from '../middleware/checkOwnerMiddleware.js';
import { UserController } from '../controllers/UserController/userController.js';

const router = Router();
const user = new UserController()

router.post('/', user.create);
router.post('/login', user.login);
router.get('/', user.getAllUsers);
router.get('/:id', user.getUserById);
router.put('/:id', authMiddleware, checkOwnerMiddleware, user.update);
router.delete('/:id', authMiddleware, checkOwnerMiddleware, user.delete);

export default router;
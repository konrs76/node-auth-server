import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { UserController } from '../controllers/UserController/userController.js';

const router = Router();
const user = new UserController()

router.post('/', user.create);
router.post('/login', user.login);
router.get('/', user.getAllUsers);
router.get('/:id', user.getUserById);
router.put('/:id', authMiddleware, user.update);
router.delete('/:id', authMiddleware, user.delete);

export default router;
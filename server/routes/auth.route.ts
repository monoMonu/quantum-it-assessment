
import { Router } from 'express'
import AuthController from '../controllers/auth.controller';
import verifyToken from '../middleware/auth.middleware';

const authController = new AuthController()

const router = Router();

router.post('/signup', authController.signup);
router.post('/signin', authController.signin);
router.post('/logout', authController.logout);
router.get('/', verifyToken, authController.getUserDetails);

export default router;
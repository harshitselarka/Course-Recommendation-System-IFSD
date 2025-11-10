import { Router } from 'express';
import { login, signup, getRecommendations } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/signup', signup);
router.post('/login', login);
router.get('/recommendations', protect, getRecommendations);

export default router;



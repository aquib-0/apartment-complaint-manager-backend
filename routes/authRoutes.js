import express from 'express';
// import { protect, authorize } from '../middlewares/authMiddleware.js';
import { protect, authorize } from '../middlewares/authMiddleware.js';
import { register, login, me, adminDashboard, googleLogin } from '../controllers/authController.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, me);
router.get('/admin-dashboard', protect, authorize('admin'), adminDashboard);
router.post('/google', googleLogin);

export default router;
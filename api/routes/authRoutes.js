import { Router } from 'express';
import { authLimiter } from '../middleware/rateLimit.js';
import { validateRegister, validateLogin } from '../middleware/validateAuth.js';
import { register, login, logout, me } from '../controllers/authController.js';

const router = Router();

// Rate-limit -> validate body -> create account & start session
router.post('/register', authLimiter, validateRegister, register);

// Rate-limit -> validate body -> verify credentials & start session
router.post('/login', authLimiter, validateLogin, login);

// Destroy session & clear cookie
router.post('/logout', logout);

// Return currently authenticated user from session
router.get('/me', me);

export default router;
import express from 'express';
import { body } from 'express-validator';
import {
  register,
  login,
  getMe,
  logout,
  refreshAccessToken
} from '../controllers/authController.js';
import protect from '../middleware/authMiddleware.js';
import validateRequest from '../middleware/validateRequest.js';

const router = express.Router();

router.post(
  '/register',
  [
    body('name').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters.'),
    body('email').isEmail().withMessage('Valid email is required.'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters.'),
    body('role')
      .optional()
      .isIn(['user', 'admin'])
      .withMessage('Role must be either user or admin.'),
    body('adminCode').optional().isString().withMessage('Admin code must be a string.')
  ],
  validateRequest,
  register
);

router.post(
  '/login',
  [
    body('email').isString().withMessage('Email is required.'),
    body('password').isString().withMessage('Password is required.')
  ],
  validateRequest,
  login
);

router.post('/refresh', refreshAccessToken);
router.get('/me', protect, getMe);
router.post('/logout', protect, logout);

export default router;

import express from 'express';
import { body } from 'express-validator';
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory
} from '../controllers/categoryController.js';
import protect from '../middleware/authMiddleware.js';
import adminOnly from '../middleware/adminMiddleware.js';
import validateRequest from '../middleware/validateRequest.js';

const router = express.Router();

router.get('/', getCategories);

router.post(
  '/',
  protect,
  adminOnly,
  [
    body('name').trim().isLength({ min: 2 }).withMessage('Category name is required.'),
    body('description').trim().isLength({ min: 3 }).withMessage('Category description is required.'),
    body('image').optional().isURL().withMessage('Image must be a valid URL.')
  ],
  validateRequest,
  createCategory
);

router.put(
  '/:id',
  protect,
  adminOnly,
  [
    body('name').optional().trim().isLength({ min: 2 }).withMessage('Category name is invalid.'),
    body('description')
      .optional()
      .trim()
      .isLength({ min: 3 })
      .withMessage('Category description is invalid.'),
    body('image').optional().isURL().withMessage('Image must be a valid URL.')
  ],
  validateRequest,
  updateCategory
);

router.delete('/:id', protect, adminOnly, deleteCategory);

export default router;

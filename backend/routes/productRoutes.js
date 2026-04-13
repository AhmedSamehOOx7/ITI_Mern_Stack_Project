import express from 'express';
import { body } from 'express-validator';
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  addProductReview
} from '../controllers/productController.js';
import protect from '../middleware/authMiddleware.js';
import adminOnly from '../middleware/adminMiddleware.js';
import validateRequest from '../middleware/validateRequest.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/:id', getProductById);

router.post(
  '/',
  protect,
  adminOnly,
  [
    body('title').trim().isLength({ min: 3 }).withMessage('Title is required.'),
    body('description').trim().isLength({ min: 10 }).withMessage('Description is required.'),
    body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number.'),
    body('stock').isInt({ min: 0 }).withMessage('Stock cannot be negative.'),
    body('category').isMongoId().withMessage('Category must be a valid ID.'),
    body('images').optional().isArray().withMessage('Images must be an array.')
  ],
  validateRequest,
  createProduct
);

router.put(
  '/:id',
  protect,
  adminOnly,
  [
    body('title').optional().trim().isLength({ min: 3 }).withMessage('Title must be at least 3 chars.'),
    body('description')
      .optional()
      .trim()
      .isLength({ min: 10 })
      .withMessage('Description must be at least 10 chars.'),
    body('price').optional().isFloat({ min: 0 }).withMessage('Price must be a positive number.'),
    body('stock').optional().isInt({ min: 0 }).withMessage('Stock cannot be negative.'),
    body('category').optional().isMongoId().withMessage('Category must be a valid ID.'),
    body('images').optional().isArray().withMessage('Images must be an array.')
  ],
  validateRequest,
  updateProduct
);

router.delete('/:id', protect, adminOnly, deleteProduct);

router.post(
  '/:id/review',
  protect,
  [
    body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5.'),
    body('review').trim().isLength({ min: 3 }).withMessage('Review is required.')
  ],
  validateRequest,
  addProductReview
);

export default router;

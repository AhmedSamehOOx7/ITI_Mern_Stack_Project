import express from 'express';
import { body } from 'express-validator';
import {
  getCart,
  addItemToCart,
  updateCartItemQuantity,
  removeCartItem,
  clearCart
} from '../controllers/cartController.js';
import protect from '../middleware/authMiddleware.js';
import validateRequest from '../middleware/validateRequest.js';

const router = express.Router();

router.use(protect);

router.get('/', getCart);

router.post(
  '/add',
  [
    body('productId').isMongoId().withMessage('Valid productId is required.'),
    body('quantity').optional().isInt({ min: 1 }).withMessage('Quantity must be at least 1.')
  ],
  validateRequest,
  addItemToCart
);

router.put(
  '/update',
  [
    body('productId').isMongoId().withMessage('Valid productId is required.'),
    body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1.')
  ],
  validateRequest,
  updateCartItemQuantity
);

router.delete('/remove/:id', removeCartItem);
router.delete('/clear', clearCart);

export default router;

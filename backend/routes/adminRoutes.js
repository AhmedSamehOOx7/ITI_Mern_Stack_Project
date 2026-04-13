import express from 'express';
import { body } from 'express-validator';
import {
  getDashboardStats,
  getUsers,
  updateUser,
  deleteUser,
  getAllOrders,
  updateOrderStatus,
  createUser,
  createOrderForUser,
  assignProductsToUser,
  assignCategoriesToUser
} from '../controllers/userController.js';
import protect from '../middleware/authMiddleware.js';
import adminOnly from '../middleware/adminMiddleware.js';
import validateRequest from '../middleware/validateRequest.js';

const router = express.Router();

router.use(protect, adminOnly);

router.get('/dashboard', getDashboardStats);

router.get('/users', getUsers);

router.post(
  '/users',
  [
    body('name').notEmpty().withMessage('Name is required.'),
    body('email').isEmail().withMessage('Valid email is required.'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters.'),
    body('role').optional().equals('user').withMessage('Only user role can be created.'),
    body('isActive').optional().isBoolean().withMessage('isActive must be true or false.')
  ],
  validateRequest,
  createUser
);

router.put(
  '/users/:id',
  [
    body('role').not().exists().withMessage('Role updates are not allowed.'),
    body('isActive').optional().isBoolean().withMessage('isActive must be true or false.')
  ],
  validateRequest,
  updateUser
);

router.post(
  '/users/:id/products',
  [
    body('productIds').isArray().withMessage('productIds must be an array.')
  ],
  validateRequest,
  assignProductsToUser
);

router.post(
  '/users/:id/categories',
  [
    body('categoryIds').isArray().withMessage('categoryIds must be an array.')
  ],
  validateRequest,
  assignCategoriesToUser
);

router.delete('/users/:id', deleteUser);

router.get('/orders', getAllOrders);

router.post(
  '/orders',
  [
    body('userId').isMongoId().withMessage('Valid userId is required.'),
    body('items').isArray({ min: 1 }).withMessage('items must be a non-empty array.'),
    body('items.*.productId').isMongoId().withMessage('Each item productId must be valid.'),
    body('items.*.quantity')
      .isInt({ min: 1 })
      .withMessage('Each item quantity must be an integer greater than 0.'),
    body('shippingAddress.fullName').trim().notEmpty().withMessage('Full name is required.'),
    body('shippingAddress.addressLine1').trim().notEmpty().withMessage('Address line 1 is required.'),
    body('shippingAddress.city').trim().notEmpty().withMessage('City is required.'),
    body('shippingAddress.state').trim().notEmpty().withMessage('State is required.'),
    body('shippingAddress.postalCode').trim().notEmpty().withMessage('Postal code is required.'),
    body('shippingAddress.country').trim().notEmpty().withMessage('Country is required.'),
    body('shippingAddress.phone').trim().notEmpty().withMessage('Phone is required.'),
    body('paymentMethod')
      .isIn(['cod', 'card', 'upi', 'netbanking'])
      .withMessage('Payment method is invalid.')
  ],
  validateRequest,
  createOrderForUser
);

router.put(
  '/orders/:id',
  [
    body('status')
      .isIn(['pending', 'processing', 'shipped', 'delivered', 'cancelled'])
      .withMessage('Invalid order status.')
  ],
  validateRequest,
  updateOrderStatus
);

export default router;

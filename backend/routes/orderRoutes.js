import express from 'express';
import { body } from 'express-validator';
import {
  createOrder,
  getMyOrders,
  getOrderById,
  cancelOrder
} from '../controllers/orderController.js';
import protect from '../middleware/authMiddleware.js';
import validateRequest from '../middleware/validateRequest.js';

const router = express.Router();

router.use(protect);

router.post(
  '/',
  [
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
  createOrder
);

router.get('/my-orders', getMyOrders);
router.get('/:id', getOrderById);
router.put('/:id/cancel', cancelOrder);

export default router;

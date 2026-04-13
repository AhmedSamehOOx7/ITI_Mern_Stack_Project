import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import { MSG } from '../constants/messages.js';
import { ROLES } from '../constants/roles.js';
import { sendError } from '../utils/errorHandler.js';

const buildOrderItems = async (cartItems) => {
  const items = [];
  let total = 0;
  for (const item of cartItems) {
    const product = await Product.findById(item.product);
    if (!product?.isActive) throw new Error(MSG.INSUFFICIENT_STOCK);
    if (item.quantity > product.stock) throw new Error(MSG.INSUFFICIENT_STOCK);
    items.push({ product: product._id, quantity: item.quantity, price: product.price });
    total += product.price * item.quantity;
  }
  return { items, total: Number(total.toFixed(2)) };
};

const isOwnerOrAdmin = (order, userId, role) => {
  return order.user._id.toString() === userId.toString() || role === ROLES.ADMIN;
};

// Create order
export const createOrder = async (req, res) => {
  try {
    const { shippingAddress, paymentMethod } = req.body;
    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart?.items.length) {
      return sendError(res, 400, MSG.CART_EMPTY);
    }

    const { items, total } = await buildOrderItems(cart.items);

    const order = await Order.create({
      user: req.user._id,
      items,
      totalPrice: total,
      shippingAddress,
      paymentMethod,
      isPaid: paymentMethod !== 'cod',
      paidAt: paymentMethod !== 'cod' ? new Date() : null
    });

    for (const item of items) {
      await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } });
    }

    cart.items = [];
    cart.totalPrice = 0;
    await cart.save();

    const populated = await Order.findById(order._id)
      .populate('user', 'name email')
      .populate('items.product', 'title images');

    res.status(201).json({ message: MSG.ORDER_CREATED, order: populated });
  } catch (error) {
    sendError(res, 400, error.message || MSG.SERVER_ERROR);
  }
};

// Get my orders
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('items.product', 'title images')
      .sort({ createdAt: -1 });
    res.json({ orders });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

// Get order by ID
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'name email')
      .populate('items.product', 'title images');

    if (!order) {
      return sendError(res, 404, MSG.ORDER_NOT_FOUND);
    }

    if (!isOwnerOrAdmin(order, req.user._id, req.user.role)) {
      return sendError(res, 403, MSG.NOT_ALLOWED);
    }

    res.json({ order });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

// Cancel order
export const cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return sendError(res, 404, MSG.ORDER_NOT_FOUND);
    }

    if (!isOwnerOrAdmin(order, req.user._id, req.user.role)) {
      return sendError(res, 403, MSG.NOT_ALLOWED);
    }

    if (order.status !== 'pending') {
      return sendError(res, 400, MSG.ONLY_PENDING);
    }

    order.status = 'cancelled';
    await order.save();

    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.product, { $inc: { stock: item.quantity } });
    }

    res.json({ message: MSG.ORDER_CANCELLED, order });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

import mongoose from 'mongoose';
import User from '../models/User.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import Category from '../models/Category.js';
import { MSG } from '../constants/messages.js';
import { ROLES } from '../constants/roles.js';
import { sendError } from '../utils/errorHandler.js';
import { getPagination, isValidRating } from '../utils/validators.js';
import { formatUser, formatPagination } from '../utils/responseBuilder.js';

// Get dashboard stats
export const getDashboardStats = async (req, res) => {
  try {
    const [totalUsers, totalProducts, totalOrders, revenueAgg, recentOrders] = await Promise.all([
      User.countDocuments({}),
      Product.countDocuments({}),
      Order.countDocuments({}),
      Order.aggregate([
        { $match: { status: { $ne: 'cancelled' } } },
        { $group: { _id: null, totalRevenue: { $sum: '$totalPrice' } } }
      ]),
      Order.find({}).populate('user', 'name email').sort({ createdAt: -1 }).limit(8)
    ]);

    res.json({
      stats: {
        totalUsers,
        totalProducts,
        totalOrders,
        totalRevenue: revenueAgg?.[0]?.totalRevenue || 0
      },
      recentOrders
    });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

// Get users
export const getUsers = async (req, res) => {
  try {
    const { page, limit, skip } = getPagination(req.query.page, req.query.limit, 10);
    const [users, total] = await Promise.all([
      User.find({}).select('-password -refreshTokenHash').sort({ createdAt: -1 }).skip(skip).limit(limit),
      User.countDocuments({})
    ]);
    res.json({ users, pagination: formatPagination(page, limit, total) });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

// Update user
export const updateUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return sendError(res, 404, MSG.USER_NOT_FOUND);

    if (typeof req.body.role !== 'undefined') {
      return sendError(res, 403, 'Cannot change role');
    }

    if (typeof req.body.isActive === 'boolean') {
      if (user.role === ROLES.ADMIN && !req.body.isActive) {
        return sendError(res, 403, MSG.ADMIN_PROTECTED);
      }
      user.isActive = req.body.isActive;
    }

    await user.save();
    res.json({ message: MSG.USER_UPDATED, user: formatUser(user) });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

// Delete user
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return sendError(res, 404, MSG.USER_NOT_FOUND);

    if (user.role === ROLES.ADMIN) {
      return sendError(res, 403, 'Cannot delete admin');
    }

    await User.deleteOne({ _id: user._id });
    res.json({ message: MSG.USER_DELETED });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

// Get all orders
export const getAllOrders = async (req, res) => {
  try {
    const query = {};
    if (req.query.status) query.status = req.query.status;
    if (req.query.userId && mongoose.Types.ObjectId.isValid(req.query.userId)) {
      query.user = req.query.userId;
    }

    const orders = await Order.find(query)
      .populate('user', 'name email')
      .populate('items.product', 'title images')
      .sort({ createdAt: -1 });

    res.json({ orders });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

// Update order status
export const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return sendError(res, 404, MSG.ORDER_NOT_FOUND);

    order.status = req.body.status;
    await order.save();
    res.json({ message: 'Order status updated', order });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

// Create order for user
export const createOrderForUser = async (req, res) => {
  try {
    const { userId, items, shippingAddress, paymentMethod } = req.body;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return sendError(res, 400, 'Invalid user ID');
    }

    const user = await User.findById(userId);
    if (!user?.isActive) return sendError(res, 404, MSG.USER_NOT_FOUND);

    if (!Array.isArray(items) || !items.length) {
      return sendError(res, 400, 'Order needs items');
    }

    const normalItems = [];
    let total = 0;

    for (const item of items) {
      const { productId, quantity: qty } = item;
      const quantity = Number(qty);

      if (!mongoose.Types.ObjectId.isValid(productId) || !Number.isInteger(quantity) || quantity < 1) {
        return sendError(res, 400, 'Invalid product or quantity');
      }

      const product = await Product.findById(productId);
      if (!product?.isActive || quantity > product.stock) {
        return sendError(res, 400, `${product?.title} unavailable`);
      }

      normalItems.push({ product: product._id, quantity, price: product.price });
      total += product.price * quantity;
    }

    const order = await Order.create({
      user: user._id,
      items: normalItems,
      totalPrice: Number(total.toFixed(2)),
      shippingAddress,
      paymentMethod,
      isPaid: paymentMethod !== 'cod',
      paidAt: paymentMethod !== 'cod' ? new Date() : null
    });

    for (const item of normalItems) {
      await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } });
    }

    const populated = await Order.findById(order._id)
      .populate('user', 'name email')
      .populate('items.product', 'title images');

    res.status(201).json({ message: MSG.ORDER_CREATED, order: populated });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

// Create user
export const createUser = async (req, res) => {
  try {
    const { name, email, password, role = ROLES.USER, isActive = true } = req.body;

    if (!name || !email || !password) {
      return sendError(res, 400, 'Name, email, password required');
    }

    if (role !== ROLES.USER) {
      return sendError(res, 403, 'Can only create users');
    }

    if (await User.findOne({ email })) {
      return sendError(res, 409, MSG.EMAIL_EXISTS);
    }

    const newUser = new User({ name, email, password, role: ROLES.USER, isActive });
    await newUser.save();

    res.status(201).json({ message: 'User created', user: formatUser(newUser) });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

// Assign products
export const assignProductsToUser = async (req, res) => {
  try {
    const { productIds } = req.body;
    if (!Array.isArray(productIds) || !productIds.length) {
      return sendError(res, 400, 'Product IDs required');
    }

    const user = await User.findById(req.params.id);
    if (!user) return sendError(res, 404, MSG.USER_NOT_FOUND);

    if (user.role === ROLES.ADMIN) {
      return sendError(res, 403, 'Cannot assign to admin');
    }

    const validProducts = await Product.find({ _id: { $in: productIds } });
    if (validProducts.length !== productIds.length) {
      return sendError(res, 400, 'Invalid product IDs');
    }

    user.accessibleProducts ??= [];
    productIds.forEach(id => {
      if (!user.accessibleProducts.some(p => String(p) === String(id))) {
        user.accessibleProducts.push(id);
      }
    });

    await user.save();
    res.json({
      message: 'Products assigned',
      user: { id: user._id, name: user.name, email: user.email, accessibleProducts: user.accessibleProducts }
    });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

// Assign categories
export const assignCategoriesToUser = async (req, res) => {
  try {
    const { categoryIds } = req.body;
    if (!Array.isArray(categoryIds) || !categoryIds.length) {
      return sendError(res, 400, 'Category IDs required');
    }

    const user = await User.findById(req.params.id);
    if (!user) return sendError(res, 404, MSG.USER_NOT_FOUND);

    if (user.role === ROLES.ADMIN) {
      return sendError(res, 403, 'Cannot assign to admin');
    }

    const validCategories = await Category.find({ _id: { $in: categoryIds } });
    if (validCategories.length !== categoryIds.length) {
      return sendError(res, 400, 'Invalid category IDs');
    }

    user.accessibleCategories ??= [];
    categoryIds.forEach(id => {
      if (!user.accessibleCategories.some(c => String(c) === String(id))) {
        user.accessibleCategories.push(id);
      }
    });

    await user.save();
    res.json({
      message: 'Categories assigned',
      user: { id: user._id, name: user.name, email: user.email, accessibleCategories: user.accessibleCategories }
    });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

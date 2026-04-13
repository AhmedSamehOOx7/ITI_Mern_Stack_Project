import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import { MSG } from '../constants/messages.js';
import { sendError } from '../utils/errorHandler.js';

const calculateTotal = async (cart) => {
  let total = 0;
  for (const item of cart.items) {
    const product = await Product.findById(item.product).select('price isActive stock');
    if (!product?.isActive) continue;
    total += product.price * Math.min(item.quantity, product.stock || item.quantity);
  }
  cart.totalPrice = Number(total.toFixed(2));
  return cart.totalPrice;
};

const getOrCreateCart = async (userId) => {
  let cart = await Cart.findOne({ user: userId });
  if (!cart) cart = await Cart.create({ user: userId, items: [], totalPrice: 0 });
  return cart;
};

// Get cart
export const getCart = async (req, res) => {
  try {
    const cart = await getOrCreateCart(req.user._id);
    const populated = await cart.populate('items.product');
    res.json({ cart: populated });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

// Add item
export const addItemToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const product = await Product.findById(productId);

    if (!product?.isActive) {
      return sendError(res, 404, MSG.PRODUCT_NOT_FOUND);
    }

    const qty = Math.max(1, Number(quantity) || 1);
    if (qty > product.stock) {
      return sendError(res, 400, MSG.INSUFFICIENT_STOCK);
    }

    let cart = await getOrCreateCart(req.user._id);
    const item = cart.items.find(i => i.product.toString() === productId);

    if (item) {
      item.quantity = Math.min(item.quantity + qty, product.stock);
    } else {
      cart.items.push({ product: productId, quantity: qty });
    }

    await calculateTotal(cart);
    await cart.save();

    const populated = await cart.populate('items.product');
    res.json({ message: MSG.ITEM_ADDED, cart: populated });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

// Update quantity
export const updateCartItemQuantity = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const qty = Number(quantity);

    if (qty < 1) {
      return sendError(res, 400, MSG.INVALID_QUANTITY);
    }

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return sendError(res, 404, MSG.PRODUCT_NOT_FOUND);

    const item = cart.items.find(i => i.product.toString() === productId);
    if (!item) return sendError(res, 404, MSG.PRODUCT_NOT_FOUND);

    const product = await Product.findById(productId);
    if (!product?.isActive || qty > product.stock) {
      return sendError(res, 400, MSG.INVALID_QUANTITY);
    }

    item.quantity = qty;
    await calculateTotal(cart);
    await cart.save();

    const populated = await cart.populate('items.product');
    res.json({ message: MSG.ITEM_UPDATED, cart: populated });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

// Remove item
export const removeCartItem = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return sendError(res, 404, MSG.PRODUCT_NOT_FOUND);

    cart.items = cart.items.filter(i => i.product.toString() !== req.params.id);
    await calculateTotal(cart);
    await cart.save();

    const populated = await cart.populate('items.product');
    res.json({ message: MSG.ITEM_REMOVED, cart: populated });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

// Clear cart
export const clearCart = async (req, res) => {
  try {
    let cart = await getOrCreateCart(req.user._id);
    cart.items = [];
    cart.totalPrice = 0;
    await cart.save();
    res.json({ message: MSG.CART_CLEARED, cart });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

import mongoose from 'mongoose';
import Product from '../models/Product.js';
import Category from '../models/Category.js';
import { MSG } from '../constants/messages.js';
import { sendError } from '../utils/errorHandler.js';
import { getPagination, isValidRating } from '../utils/validators.js';
import { formatPagination } from '../utils/responseBuilder.js';

// Get all products
export const getProducts = async (req, res) => {
  try {
    const { page, limit, skip } = getPagination(req.query.page, req.query.limit, 8);
    
    const filter = { isActive: true };
    if (req.query.search) {
      const regex = new RegExp(req.query.search, 'i');
      filter.$or = [{ title: regex }, { description: regex }];
    }
    if (req.query.category && mongoose.Types.ObjectId.isValid(req.query.category)) {
      filter.category = req.query.category;
    }

    const sorts = {
      price_asc: { price: 1 },
      price_desc: { price: -1 },
      top_rated: { averageRating: -1, createdAt: -1 },
      newest: { createdAt: -1 }
    };
    const sort = sorts[req.query.sort] || sorts.newest;

    const [products, total] = await Promise.all([
      Product.find(filter).populate('category', 'name').sort(sort).skip(skip).limit(limit),
      Product.countDocuments(filter)
    ]);

    res.json({ products, pagination: formatPagination(page, limit, total) });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

// Get product by ID
export const getProductById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return sendError(res, 400, MSG.PRODUCT_NOT_FOUND);
    }

    const product = await Product.findById(req.params.id)
      .populate('category', 'name description image')
      .populate('ratings.user', 'name');

    if (!product?.isActive) {
      return sendError(res, 404, MSG.PRODUCT_NOT_FOUND);
    }

    res.json({ product });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

// Create product
export const createProduct = async (req, res) => {
  try {
    const { title, description, price, stock, category, images, isActive } = req.body;

    if (!await Category.findById(category)) {
      return sendError(res, 400, MSG.INVALID_CATEGORY);
    }

    const product = await Product.create({
      title,
      description,
      price,
      stock,
      category,
      images: Array.isArray(images) ? images : [],
      isActive: isActive ?? true
    });

    res.status(201).json({ message: MSG.PRODUCT_CREATED, product });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

// Update product
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return sendError(res, 404, MSG.PRODUCT_NOT_FOUND);
    }

    const { title, description, price, stock, category, images, isActive } = req.body;

    if (category && !await Category.findById(category)) {
      return sendError(res, 400, MSG.INVALID_CATEGORY);
    }

    Object.assign(product, {
      ...(title && { title }),
      ...(description && { description }),
      ...(price !== undefined && { price }),
      ...(stock !== undefined && { stock }),
      ...(category && { category }),
      ...(Array.isArray(images) && { images }),
      ...(isActive !== undefined && { isActive })
    });

    await product.save();
    res.json({ message: MSG.PRODUCT_UPDATED, product });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

// Delete product
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return sendError(res, 404, MSG.PRODUCT_NOT_FOUND);
    }
    res.json({ message: MSG.PRODUCT_DELETED });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

// Add review
export const addProductReview = async (req, res) => {
  try {
    const { rating, review } = req.body;

    if (!isValidRating(rating)) {
      return sendError(res, 400, 'Rating must be 1-5');
    }

    const product = await Product.findById(req.params.id);
    if (!product?.isActive) {
      return sendError(res, 404, MSG.PRODUCT_NOT_FOUND);
    }

    const idx = product.ratings.findIndex(e => e.user.toString() === req.user._id.toString());
    if (idx >= 0) {
      product.ratings[idx] = { user: req.user._id, rating, review };
    } else {
      product.ratings.push({ user: req.user._id, rating, review });
    }

    product.recalculateAverageRating();
    await product.save();

    res.json({
      message: MSG.REVIEW_OK,
      averageRating: product.averageRating,
      totalReviews: product.ratings.length
    });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

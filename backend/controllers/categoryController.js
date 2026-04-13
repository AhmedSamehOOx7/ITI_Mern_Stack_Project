import Category from '../models/Category.js';
import { MSG } from '../constants/messages.js';
import { sendError } from '../utils/errorHandler.js';

// Get all categories
export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find({ isActive: true }).sort({ createdAt: -1 });
    res.json({ categories });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

// Create category
export const createCategory = async (req, res) => {
  try {
    const { name, description, image, isActive } = req.body;

    if (await Category.findOne({ name: name?.trim() })) {
      return sendError(res, 409, MSG.CATEGORY_EXISTS);
    }

    const category = await Category.create({
      name,
      description,
      image,
      isActive: typeof isActive === 'boolean' ? isActive : true
    });

    res.status(201).json({ message: MSG.CATEGORY_CREATED, category });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

// Update category
export const updateCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return sendError(res, 404, MSG.CATEGORY_NOT_FOUND);
    }

    const updates = {};
    if (typeof req.body.name !== 'undefined') updates.name = req.body.name;
    if (typeof req.body.description !== 'undefined') updates.description = req.body.description;
    if (typeof req.body.image !== 'undefined') updates.image = req.body.image;
    if (typeof req.body.isActive === 'boolean') updates.isActive = req.body.isActive;

    Object.assign(category, updates);
    await category.save();

    res.json({ message: MSG.CATEGORY_UPDATED, category });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

// Delete category
export const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) {
      return sendError(res, 404, MSG.CATEGORY_NOT_FOUND);
    }
    res.json({ message: MSG.CATEGORY_DELETED });
  } catch (error) {
    sendError(res, 500, MSG.SERVER_ERROR);
  }
};

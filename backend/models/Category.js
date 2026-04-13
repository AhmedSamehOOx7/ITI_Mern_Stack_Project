import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Category name is required.'],
      unique: true,
      trim: true,
      minlength: [2, 'Category name must be at least 2 characters long.'],
      maxlength: [60, 'Category name cannot exceed 60 characters.']
    },
    description: {
      type: String,
      required: [true, 'Category description is required.'],
      trim: true,
      maxlength: [400, 'Description cannot exceed 400 characters.']
    },
    image: {
      type: String,
      default: ''
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model('Category', categorySchema);

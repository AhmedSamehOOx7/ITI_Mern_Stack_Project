import mongoose from 'mongoose';

const ratingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5
    },
    review: {
      type: String,
      required: true,
      trim: true,
      maxlength: [1000, 'Review cannot exceed 1000 characters.']
    }
  },
  {
    timestamps: { createdAt: true, updatedAt: false }
  }
);

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Product title is required.'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters long.'],
      maxlength: [120, 'Title cannot exceed 120 characters.']
    },
    description: {
      type: String,
      required: [true, 'Product description is required.'],
      trim: true,
      maxlength: [2500, 'Description cannot exceed 2500 characters.']
    },
    price: {
      type: Number,
      required: [true, 'Product price is required.'],
      min: [0, 'Price cannot be negative.']
    },
    stock: {
      type: Number,
      required: [true, 'Stock is required.'],
      min: [0, 'Stock cannot be negative.'],
      default: 0
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Category is required.']
    },
    images: {
      type: [String],
      default: []
    },
    ratings: {
      type: [ratingSchema],
      default: []
    },
    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: { createdAt: true, updatedAt: false }
  }
);

/**
 * Recalculates and updates average rating from ratings array.
 * @returns {number} Newly calculated average rating.
 */
productSchema.methods.recalculateAverageRating = function recalculateAverageRating() {
  if (!this.ratings.length) {
    this.averageRating = 0;
    return this.averageRating;
  }

  const total = this.ratings.reduce((sum, current) => sum + current.rating, 0);
  this.averageRating = Number((total / this.ratings.length).toFixed(1));
  return this.averageRating;
};

export default mongoose.model('Product', productSchema);

import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import Cart from '../models/Cart.js';

dotenv.config({ path: '.env' });

// Seed database with minimal sample data for development
const seedData = async () => {
  await connectDB();

  // Clear all collections
  await Promise.all([
    User.deleteMany({}),
    Category.deleteMany({}),
    Product.deleteMany({}),
    Order.deleteMany({}),
    Cart.deleteMany({})
  ]);

  // Hash passwords
  const adminPassword = await bcrypt.hash('Admin@123', 10);
  const userPassword = await bcrypt.hash('User@1234', 10);

  // Create 2 users: admin and customer
  const [admin, user] = await User.insertMany([
    {
      name: 'Admin User',
      email: 'admin@example.com',
      password: adminPassword,
      role: 'admin',
      isActive: true
    },
    {
      name: 'John Customer',
      email: 'user@example.com',
      password: userPassword,
      role: 'user',
      isActive: true
    }
  ]);

  // Create 3 sample categories
  const categories = await Category.insertMany([
    {
      name: 'Electronics',
      description: 'Latest gadgets, phones, audio gear and accessories.',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c',
      isActive: true
    },
    {
      name: 'Fashion',
      description: 'Trending clothing and accessories for daily style.',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8',
      isActive: true
    },
    {
      name: 'Home',
      description: 'Essentials and décor for modern living spaces.',
      image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511',
      isActive: true
    }
  ]);

  // Create 3 sample products with ratings
  await Product.insertMany([
    {
      title: 'Wireless Noise-Cancelling Headphones',
      description: 'Premium over-ear headphones with active noise cancellation and 30-hour battery life.',
      price: 199.99,
      stock: 25,
      category: categories[0]._id,
      images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e'],
      averageRating: 4.5,
      ratings: [
        {
          user: user._id,
          rating: 5,
          review: 'Excellent audio quality and battery backup.'
        },
        {
          user: admin._id,
          rating: 4,
          review: 'Great value for the price point.'
        }
      ],
      isActive: true
    },
    {
      title: 'Classic Denim Jacket',
      description: 'Comfortable denim jacket with timeless style and durable stitching.',
      price: 59.99,
      stock: 50,
      category: categories[1]._id,
      images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab'],
      averageRating: 4.0,
      ratings: [],
      isActive: true
    },
    {
      title: 'Minimalist Table Lamp',
      description: 'Warm LED table lamp with modern design, ideal for bedside and work desks.',
      price: 34.5,
      stock: 40,
      category: categories[2]._id,
      images: ['https://images.unsplash.com/photo-1519710164239-da123dc03ef4'],
      averageRating: 0,
      ratings: [],
      isActive: true
    }
  ]);

  console.log('✓ Seed complete: 2 users, 3 categories, 3 products');
  console.log('✓ Admin login: admin@example.com / Admin@123');
  console.log('✓ User login: user@example.com / User@1234');
  await mongoose.connection.close();
};

// Run seeder
seedData().catch(async (error) => {
  console.error('✗ Seed failed:', error.message);
  await mongoose.connection.close();
  process.exit(1);
});

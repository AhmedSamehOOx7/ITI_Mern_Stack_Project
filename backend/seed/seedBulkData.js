import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import Cart from '../models/Cart.js';

dotenv.config({ path: '.env' });

const CATEGORY_SEEDS = [
  {
    name: 'Electronics',
    description: 'Phones, gadgets, accessories and smart devices.',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c'
  },
  {
    name: 'Fashion',
    description: 'Trending apparel and lifestyle products.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8'
  },
  {
    name: 'Home',
    description: 'Home decor and daily utility essentials.',
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511'
  },
  {
    name: 'Sports',
    description: 'Fitness and outdoor activity equipment.',
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b'
  },
  {
    name: 'Books',
    description: 'Learning, fiction, and professional books.',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794'
  },
  {
    name: 'Beauty',
    description: 'Skincare, grooming, and personal care products.',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9'
  },
  {
    name: 'Grocery',
    description: 'Everyday pantry staples and packaged foods.',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e'
  },
  {
    name: 'Office',
    description: 'Workspace and productivity essentials.',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72'
  }
];

const ADJECTIVES = ['Smart', 'Premium', 'Modern', 'Classic', 'Advanced', 'Ultra', 'Eco', 'Compact'];
const NOUNS = ['Headphones', 'Jacket', 'Lamp', 'Backpack', 'Keyboard', 'Shoes', 'Watch', 'Speaker'];
const ORDER_STATUSES = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
const PAYMENT_METHODS = ['cod', 'card', 'upi', 'netbanking'];
const ADDRESS_BOOK = [
  { city: 'Mumbai', state: 'Maharashtra', country: 'India' },
  { city: 'Delhi', state: 'Delhi', country: 'India' },
  { city: 'Bengaluru', state: 'Karnataka', country: 'India' },
  { city: 'Hyderabad', state: 'Telangana', country: 'India' },
  { city: 'Pune', state: 'Maharashtra', country: 'India' }
];

const buildProductTitle = (index) => {
  const adjective = ADJECTIVES[index % ADJECTIVES.length];
  const noun = NOUNS[Math.floor(index / ADJECTIVES.length) % NOUNS.length];
  return `${adjective} ${noun} ${index + 1}`;
};

const buildProductDescription = (title) => {
  return `High quality ${title.toLowerCase()} designed for daily use, reliable performance, and long-term durability.`;
};

const buildShippingAddress = (customer, index) => {
  const location = ADDRESS_BOOK[index % ADDRESS_BOOK.length];

  return {
    fullName: customer.name,
    addressLine1: `${100 + index} Market Street`,
    addressLine2: `Suite ${index % 20 + 1}`,
    city: location.city,
    state: location.state,
    postalCode: `${400000 + index}`,
    country: location.country,
    phone: `9${String(100000000 + index).padStart(9, '0')}`
  };
};

const buildOrderItems = (products, index) => {
  const itemCount = 1 + (index % 3);

  return Array.from({ length: itemCount }, (_, itemIndex) => {
    const product = products[(index * 3 + itemIndex * 7) % products.length];
    const quantity = 1 + ((index + itemIndex) % 2);

    return {
      product: product._id,
      quantity,
      price: product.price
    };
  });
};

const calculateTotal = (items) => {
  return Number(items.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2));
};

const seedBulkData = async () => {
  await connectDB();

  const productCount = Number(process.env.BULK_PRODUCT_COUNT || 50);
  const customerCount = Number(process.env.BULK_USER_COUNT || 25);
  const categoryCount = Math.min(Number(process.env.BULK_CATEGORY_COUNT || CATEGORY_SEEDS.length), CATEGORY_SEEDS.length);
  const cartCount = Math.min(Number(process.env.BULK_CART_COUNT || customerCount), customerCount);
  const orderCount = Number(process.env.BULK_ORDER_COUNT || customerCount * 2);

  await Promise.all([
    User.deleteMany({}),
    Category.deleteMany({}),
    Product.deleteMany({}),
    Order.deleteMany({}),
    Cart.deleteMany({})
  ]);

  const users = await User.create([
    {
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'Admin@123',
      role: 'admin',
      isActive: true
    },
    ...Array.from({ length: customerCount }, (_, index) => ({
      name: `Customer ${index + 1}`,
      email: `customer${index + 1}@example.com`,
      password: 'User@1234',
      role: 'user',
      isActive: true
    }))
  ]);

  const admin = users[0];
  const customers = users.slice(1);

  const categories = await Category.insertMany(
    CATEGORY_SEEDS.slice(0, categoryCount).map((category, index) => ({
      ...category,
      isActive: true,
      description: `${category.description} (${index + 1})`
    }))
  );

  const products = await Product.insertMany(
    Array.from({ length: productCount }, (_, index) => {
      const title = buildProductTitle(index);
      const category = categories[index % categories.length];
      const primaryReviewer = customers[index % customers.length] || admin;
      const secondaryReviewer = customers[(index + 7) % customers.length] || admin;
      const firstRating = (index % 5) + 1;
      const ratings = [
        {
          user: primaryReviewer._id,
          rating: firstRating,
          review: `Reliable ${title.toLowerCase()} for everyday use.`
        }
      ];

      if (index % 3 === 0) {
        ratings.push({
          user: secondaryReviewer._id,
          rating: ((index + 2) % 5) + 1,
          review: 'Solid build quality and good value.'
        });
      }

      const averageRating = Number(
        (ratings.reduce((sum, current) => sum + current.rating, 0) / ratings.length).toFixed(1)
      );

      return {
        title,
        description: buildProductDescription(title),
        price: Number((14 + (index % 20) * 4.25).toFixed(2)),
        stock: 12 + (index % 60),
        category: category._id,
        images: [`https://picsum.photos/seed/ecom-${index + 1}/600/400`],
        ratings,
        averageRating,
        isActive: true
      };
    })
  );

  const carts = await Cart.insertMany(
    customers.slice(0, cartCount).map((customer, index) => {
      const cartItems = Array.from({ length: 2 + (index % 3) }, (_, itemIndex) => {
        const product = products[(index * 5 + itemIndex * 11) % products.length];

        return {
          product: product._id,
          quantity: 1 + ((index + itemIndex) % 2)
        };
      });

      const totalPrice = Number(
        cartItems
          .reduce((sum, item) => {
            const product = products.find((currentProduct) => String(currentProduct._id) === String(item.product));
            return sum + product.price * item.quantity;
          }, 0)
          .toFixed(2)
      );

      return {
        user: customer._id,
        items: cartItems,
        totalPrice
      };
    })
  );

  const orders = await Order.insertMany(
    Array.from({ length: orderCount }, (_, index) => {
      const customer = customers[index % customers.length];
      const items = buildOrderItems(products, index);
      const totalPrice = calculateTotal(items);
      const status = ORDER_STATUSES[index % ORDER_STATUSES.length];
      const paymentMethod = PAYMENT_METHODS[index % PAYMENT_METHODS.length];
      const isPaid = status === 'processing' || status === 'shipped' || status === 'delivered';

      return {
        user: customer._id,
        items,
        totalPrice,
        status,
        shippingAddress: buildShippingAddress(customer, index),
        paymentMethod,
        isPaid,
        paidAt: isPaid ? new Date(Date.now() - index * 86400000) : null
      };
    })
  );

  console.log(
    `✓ Bulk seed complete: ${users.length} users, ${categories.length} categories, ${products.length} products, ${carts.length} carts, ${orders.length} orders`
  );
  console.log('✓ Admin login: admin@example.com / Admin@123');
  console.log('✓ Customer login: customer1@example.com / User@1234');

  await mongoose.connection.close();
};

seedBulkData().catch(async (error) => {
  console.error('✗ Seed failed:', error.message);
  await mongoose.connection.close();
  process.exit(1);
});

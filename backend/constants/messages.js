/**
 * Simple message constants - all in one place
 */

export const MSG = {
  // Auth
  REGISTER_OK: 'User registered successfully',
  LOGIN_OK: 'Login successful',
  LOGOUT_OK: 'Logged out successfully',
  AUTH_ERROR: 'Incorrect email or password',
  TOKEN_MISSING: 'Token missing',
  TOKEN_INVALID: 'Invalid token',
  LOGIN_FIRST: 'Please login first',
  INVALID_ROLE: 'Invalid role',
  ONLY_ONE_ADMIN: 'Only one admin allowed',
  INVALID_ADMIN_CODE: 'Invalid admin code',
  EMAIL_EXISTS: 'Email already registered',
  
  // Products
  PRODUCT_NOT_FOUND: 'Product not found',
  PRODUCTS_OK: 'Products fetched',
  PRODUCT_CREATED: 'Product created',
  PRODUCT_UPDATED: 'Product updated',
  PRODUCT_DELETED: 'Product deleted',
  INVALID_CATEGORY: 'Invalid category',
  REVIEW_OK: 'Review submitted',
  
  // Orders
  ORDER_NOT_FOUND: 'Order not found',
  ORDERS_OK: 'Orders fetched',
  ORDER_CREATED: 'Order created',
  ORDER_CANCELLED: 'Order cancelled',
  CART_EMPTY: 'Cart is empty',
  INSUFFICIENT_STOCK: 'Insufficient stock',
  ONLY_PENDING: 'Only pending orders can be cancelled',
  NOT_ALLOWED: 'Not allowed',
  
  // Cart
  CART_OK: 'Cart fetched',
  ITEM_ADDED: 'Item added to cart',
  ITEM_UPDATED: 'Cart updated',
  ITEM_REMOVED: 'Item removed',
  CART_CLEARED: 'Cart cleared',
  INVALID_QUANTITY: 'Invalid quantity',
  
  // Categories
  CATEGORY_NOT_FOUND: 'Category not found',
  CATEGORIES_OK: 'Categories fetched',
  CATEGORY_CREATED: 'Category created',
  CATEGORY_UPDATED: 'Category updated',
  CATEGORY_DELETED: 'Category deleted',
  CATEGORY_EXISTS: 'Category already exists',
  
  // Users
  USER_NOT_FOUND: 'User not found',
  USERS_OK: 'Users fetched',
  USER_UPDATED: 'User updated',
  USER_DELETED: 'User deleted',
  ADMIN_PROTECTED: 'Admin cannot be deactivated',
  
  // Validation
  VALIDATION_ERROR: 'Validation failed',
  
  // Errors
  UNAUTHORIZED: 'Unauthorized',
  FORBIDDEN: 'Forbidden',
  SERVER_ERROR: 'Server error',
  ROUTE_NOT_FOUND: 'Route not found'
};

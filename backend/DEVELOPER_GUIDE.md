# Backend Refactoring - Developer Quick Guide

## 🚀 Quick Start

### Using Constants
```javascript
// OLD (magic strings)
if (user.role === 'admin') { }
res.status(403).json({ message: 'Access denied. Admins only.' });

// NEW (constants)
import { ROLES } from '../constants/roles.js';
import { COMMON_MESSAGES } from '../constants/messages.js';

if (user.role === ROLES.ADMIN) { }
res.status(403).json({ message: COMMON_MESSAGES.ACCESS_DENIED });
```

### Using Error Handler
```javascript
// OLD (direct res.status)
res.status(500).json({ message: error.message || 'Failed to fetch users.' });

// NEW (error handler)
import { sendErrorResponse } from '../utils/errorHandler.js';
import { USER_MESSAGES } from '../constants/messages.js';

sendErrorResponse(res, 500, USER_MESSAGES.FETCH_FAILED);
```

### Using Response Builders
```javascript
// OLD (manual object building)
res.json({
  message: 'User created successfully.',
  user: {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    isActive: user.isActive,
    createdAt: user.createdAt
  }
});

// NEW (response builder)
import { buildUserResponse } from '../utils/responseBuilder.js';

res.json({
  message: 'User created successfully.',
  user: buildUserResponse(user)
});
```

### Using Validators
```javascript
// OLD (inline validation)
const regex = /^\S+@\S+\.\S+$/;
if (!regex.test(email) || email.length > 254) {
  return res.status(400).json({ message: 'Invalid email' });
}

// NEW (validator function)
import { isValidEmail } from '../utils/validators.js';

if (!isValidEmail(email)) {
  return sendErrorResponse(res, 400, 'Invalid email');
}
```

### Using Pagination Helper
```javascript
// OLD (manual calculation)
const page = Math.max(1, Number(req.query.page) || 1);
const limit = Math.max(1, Number(req.query.limit) || 10);
const skip = (page - 1) * limit;
// ...
res.json({
  users,
  pagination: { page, limit, total, totalPages: Math.ceil(total / limit) }
});

// NEW (validator & builder)
import { validatePaginationParams, buildPaginationResponse } from '../utils/...';

const { page, limit, skip } = validatePaginationParams(req.query.page, req.query.limit, 10);
// ...
res.json({
  users,
  pagination: buildPaginationResponse(page, limit, total)
});
```

---

## 📋 Constants Available

### `/constants/roles.js`
```javascript
ROLES.USER    // 'user'
ROLES.ADMIN   // 'admin'
VALID_ROLES   // ['user', 'admin']
```

### `/constants/messages.js`
```javascript
AUTH_MESSAGES       // Auth-related messages
PRODUCT_MESSAGES   // Product operations
ORDER_MESSAGES     // Order operations
CART_MESSAGES      // Cart operations
CATEGORY_MESSAGES  // Category operations
USER_MESSAGES      // User management
COMMON_MESSAGES    // Generic messages
```

---

## 🛠️ Utilities Available

### `errorHandler.js`
- `sendErrorResponse(res, statusCode, message, errors?)` - Send standardized error
- `asyncHandler(fn)` - Wrapper for async functions
- `errorHandler(error, req, res, next)` - Global error middleware

### `responseBuilder.js`
- `buildUserResponse(user)` - Full user object
- `buildMinimalUserResponse(user)` - Lightweight user object
- `buildProductResponse(product)` - Product object
- `buildPaginationResponse(page, limit, total)` - Pagination metadata
- `buildAuthResponse(message, token, user)` - Auth response

### `validators.js`
- `isValidEmail(email)` - Validate email format
- `isValidPassword(password)` - Validate password
- `validatePaginationParams(page, limit, defaultLimit)` - Validate & calculate pagination
- `isValidQuantity(quantity)` - Validate quantity
- `isValidRating(rating)` - Validate rating (1-5)

---

## 🔍 Common Patterns

### Creating a New Endpoint
```javascript
import { sendErrorResponse } from '../utils/errorHandler.js';
import { PRODUCT_MESSAGES } from '../constants/messages.js';
import { buildProductResponse } from '../utils/responseBuilder.js';

export const getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return sendErrorResponse(res, 404, PRODUCT_MESSAGES.PRODUCT_NOT_FOUND);
    }
    res.json({ product: buildProductResponse(product) });
  } catch (error) {
    sendErrorResponse(res, 500, PRODUCT_MESSAGES.FETCH_FAILED);
  }
};
```

### Handling Permissions
```javascript
import { ROLES } from '../constants/roles.js';
import { COMMON_MESSAGES } from '../constants/messages.js';

if (req.user.role !== ROLES.ADMIN) {
  return sendErrorResponse(res, 403, COMMON_MESSAGES.ACCESS_DENIED);
}
```

### Pagination
```javascript
import { validatePaginationParams, buildPaginationResponse } from '../utils/...';

const { page, limit, skip } = validatePaginationParams(req.query.page, req.query.limit);
const [items, total] = await Promise.all([
  Model.find().skip(skip).limit(limit),
  Model.countDocuments()
]);
res.json({
  items,
  pagination: buildPaginationResponse(page, limit, total)
});
```

---

## ⚠️ Important Changes

### 1. Logout Changes
Users are no longer deleted on logout. All users now:
- Clear refresh token hash
- Clear refresh token cookie
- Respond with success message

### 2. Error Response Format
All errors follow this format:
```json
{
  "message": "Error message",
  "errors": [  // optional
    { "field": "email", "message": "Invalid email" }
  ]
}
```

### 3. Success Response Format
```json
{
  "message": "Success message",
  "data": {},
  "pagination": {}  // if applicable
}
```

---

## 🚨 Troubleshooting

### "Cannot find module" error
- Check import paths are correct
- Ensure files exist in utils/, constants/
- Verify file extensions (.js)

### "Undefined message"
- Check message exists in constants/messages.js
- Verify import statement is correct
- Check capitalization

### "TypeError: sendErrorResponse is not a function"
- Verify import: `import { sendErrorResponse } from '../utils/errorHandler.js';`
- Check file path is correct

---

## 📝 Adding New Messages

Add to `/constants/messages.js`:
```javascript
export const MY_FEATURE_MESSAGES = {
  SUCCESS: 'Operation successful.',
  FAILED: 'Operation failed.',
  NOT_FOUND: 'Item not found.',
};
```

Then use:
```javascript
import { MY_FEATURE_MESSAGES } from '../constants/messages.js';
sendErrorResponse(res, 404, MY_FEATURE_MESSAGES.NOT_FOUND);
```

---

## 📚 File Reference

| File | Purpose | Location |
|------|---------|----------|
| roles.js | Role constants | `/constants/roles.js` |
| messages.js | All messages | `/constants/messages.js` |
| errorHandler.js | Error handling | `/utils/errorHandler.js` |
| responseBuilder.js | Response formatting | `/utils/responseBuilder.js` |
| validators.js | Validation functions | `/utils/validators.js` |
| authController.js | Auth endpoints | `/controllers/authController.js` |
| server.js | Server config | `/server.js` |

---

## ✅ Checklist for New Controllers

- [ ] Import needed messages from constants
- [ ] Use `sendErrorResponse` for errors
- [ ] Use `buildXResponse` for responses
- [ ] Use validators for input validation
- [ ] Use constants for role checks
- [ ] Handle errors in try-catch
- [ ] Return appropriate status codes

---

**Last Updated**: April 12, 2026
**Version**: 1.0

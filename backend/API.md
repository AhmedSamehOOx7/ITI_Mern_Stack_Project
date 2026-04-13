# E-Commerce Backend API Documentation

## Base URL
- Local: `http://localhost:5000`
- API Prefix: `/api`

Example full URL: `http://localhost:5000/api/products`

---

## Authentication
Protected routes require:
- Header: `Authorization: Bearer <access_token>`

Refresh token flow:
- Refresh token is stored as HTTP-only cookie: `refreshToken`
- Use `POST /api/auth/refresh` to obtain a new access token

---

## Response Conventions
### Success
Most successful responses return:
- `message` (optional)
- resource payload (`user`, `product`, `orders`, etc.)

### Validation Errors (`422`)
```json
{
  "message": "Validation failed.",
  "errors": [
    {
      "field": "email",
      "message": "Valid email is required."
    }
  ]
}
```

### Common Error Status Codes
- `400`: Bad request/business rule violation
- `401`: Unauthorized (missing/invalid token)
- `403`: Forbidden (insufficient role/policy blocked)
- `404`: Not found
- `409`: Conflict (already exists)
- `422`: Validation failed
- `500`: Server error

---

## Health
### GET `/api/health`
Check API status.

**Response `200`**
```json
{ "message": "API is running." }
```

---

## Auth Endpoints (`/api/auth`)

### POST `/register`
Register a new account.

**Body**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123",
  "role": "user",
  "adminCode": "ADMIN123"
}
```

**Notes**
- `role` defaults to `user`
- `role=admin` requires valid `adminCode`
- Only **one admin account** is allowed globally; additional admin registration is blocked

**Response `201`**
```json
{
  "message": "User registered successfully.",
  "token": "<access_token>",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "createdAt": "..."
  }
}
```

### POST `/login`
Login and receive access token + refresh cookie.

**Body**
```json
{
  "email": "john@example.com",
  "password": "Password123"
}
```

### POST `/refresh`
Issue new access token using refresh cookie.

**Response `200`**
```json
{ "token": "<new_access_token>" }
```

### GET `/me` (Protected)
Return current authenticated user.

### POST `/logout` (Protected)
Invalidate refresh token hash and clear cookie.

---

## Products Endpoints (`/api/products`)

### GET `/`
Get paginated active products.

**Query Params**
- `page` (default `1`)
- `limit` (default `8`)
- `search` (title/description)
- `category` (Mongo ObjectId)
- `sort`: `price_asc` | `price_desc` | `top_rated` | `newest`

**Response `200`**
```json
{
  "products": [ ... ],
  "pagination": {
    "page": 1,
    "limit": 8,
    "total": 20,
    "totalPages": 3
  }
}
```

### GET `/:id`
Get product details by id.

### POST `/` (Protected + Admin)
Create product.

**Body**
```json
{
  "title": "Wireless Mouse",
  "description": "Ergonomic mouse with long battery life",
  "price": 29.99,
  "stock": 100,
  "category": "<category_id>",
  "images": ["https://..."],
  "isActive": true
}
```

### PUT `/:id` (Protected + Admin)
Update product fields.

### DELETE `/:id` (Protected + Admin)
Delete product.

### POST `/:id/review` (Protected)
Add/update current user review.

**Body**
```json
{
  "rating": 5,
  "review": "Great product"
}
```

---

## Categories Endpoints (`/api/categories`)

### GET `/`
Get all active categories.

### POST `/` (Protected + Admin)
Create category.

**Body**
```json
{
  "name": "Electronics",
  "description": "Phones, gadgets and accessories",
  "image": "https://...",
  "isActive": true
}
```

### PUT `/:id` (Protected + Admin)
Update category.

### DELETE `/:id` (Protected + Admin)
Delete category.

---

## Cart Endpoints (`/api/cart`) (All Protected)

### GET `/`
Get current user cart (auto-creates empty cart if not found).

### POST `/add`
Add item to cart.

**Body**
```json
{
  "productId": "<product_id>",
  "quantity": 2
}
```

### PUT `/update`
Update item quantity.

**Body**
```json
{
  "productId": "<product_id>",
  "quantity": 3
}
```

### DELETE `/remove/:id`
Remove product from cart by product id.

### DELETE `/clear`
Clear all cart items.

---

## Orders Endpoints (`/api/orders`) (All Protected)

### POST `/`
Create order from current user cart.

**Body**
```json
{
  "shippingAddress": {
    "fullName": "John Doe",
    "addressLine1": "123 Main St",
    "city": "Cairo",
    "state": "Cairo",
    "postalCode": "11511",
    "country": "Egypt",
    "phone": "+201000000000"
  },
  "paymentMethod": "cod"
}
```

`paymentMethod` allowed values:
- `cod`
- `card`
- `upi`
- `netbanking`

### GET `/my-orders`
Get current user orders.

### GET `/:id`
Get one order if requester is owner or admin.

### PUT `/:id/cancel`
Cancel order if requester is owner/admin and order status is `pending`.

---

## Admin Endpoints (`/api/admin`) (Protected + Admin)

### GET `/dashboard`
Get admin dashboard statistics and recent orders.

### GET `/users`
Get paginated users.

**Query Params**
- `page` (default `1`)
- `limit` (default `10`)

### POST `/users`
Create a new **regular user** from admin panel.

**Important policy**
- Admin can create **user** accounts only (not admin)

**Body**
```json
{
  "name": "New User",
  "email": "newuser@example.com",
  "password": "Password123",
  "role": "user",
  "isActive": true
}
```

### PUT `/users/:id`
Update user active state.

**Important policy**
- Role updates are blocked
- Admin account cannot be deactivated

**Body**
```json
{
  "isActive": false
}
```

### DELETE `/users/:id`
Delete user.

**Important policy**
- Admin account cannot be deleted

### POST `/users/:id/products`
Assign accessible products to a non-admin user.

**Body**
```json
{
  "productIds": ["<product_id_1>", "<product_id_2>"]
}
```

### POST `/users/:id/categories`
Assign accessible categories to a non-admin user.

**Body**
```json
{
  "categoryIds": ["<category_id_1>", "<category_id_2>"]
}
```

### GET `/orders`
Get all orders.

**Query Params**
- `status` (`pending|processing|shipped|delivered|cancelled`)
- `userId` (Mongo ObjectId)

### POST `/orders`
Create an order for a specific user from admin panel.

**Body**
```json
{
  "userId": "<user_id>",
  "items": [
    { "productId": "<product_id_1>", "quantity": 2 },
    { "productId": "<product_id_2>", "quantity": 1 }
  ],
  "shippingAddress": {
    "fullName": "John Doe",
    "addressLine1": "123 Main St",
    "city": "Cairo",
    "state": "Cairo",
    "postalCode": "11511",
    "country": "Egypt",
    "phone": "+201000000000"
  },
  "paymentMethod": "cod"
}
```

### PUT `/orders/:id`
Update order status.

**Body**
```json
{
  "status": "shipped"
}
```

---

## Single-Admin Business Rules (Current Implementation)
1. Only one admin is allowed in the system.
2. Registering a second admin via `/api/auth/register` is blocked.
3. Admin panel cannot create admin users.
4. Admin role updates are blocked from `/api/admin/users/:id`.
5. Existing admin account cannot be deactivated or deleted.

---

## Quick Test Flow (Suggested)
1. Register/Login user via `/api/auth/*`
2. Create categories/products as admin
3. Add items to cart via `/api/cart/*`
4. Place order via `/api/orders`
5. Manage users/orders via `/api/admin/*`

---

## Notes
- All IDs are MongoDB ObjectIds.
- Protected routes require a valid access token.
- Refresh flow depends on cookie support (`credentials: include` on frontend requests).

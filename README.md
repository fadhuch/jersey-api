# Perfume House API

Production-ready ecommerce backend using Node.js, Express, MongoDB, Mongoose, JWT, Google OAuth, Stripe, WhatsApp Cloud API, Zod, and Cloudinary.

## Features
- Authentication with email/password + Google login
- User roles (customer/admin)
- Product CRUD with dynamic attributes
- Cart and wishlist
- Order management
- Stripe checkout + webhook
- WhatsApp order notifications
- Ads/banner management
- Security hardening (helmet, cors, rate limit, sanitize)
- Modular clean architecture

## Folder Structure
```text
src/
  config/
  database/
  middlewares/
  modules/
    auth/
    users/
    products/
    cart/
    wishlist/
    orders/
    payments/
    ads/
    notifications/
  routes/
  services/
  utils/
  app.js
  server.js
```

## Setup
1. Install dependencies
```bash
npm install
```

2. Create .env from .env.example and configure values.

3. Seed sample data (optional)
```bash
npm run seed
```

4. Run development server
```bash
npm run dev
```

5. Run production server
```bash
npm start
```

## Key API Endpoints
- POST /api/auth/register
- POST /api/auth/login
- POST /api/auth/google
- GET /api/products
- GET /api/products/:slug
- POST /api/products
- POST /api/cart/add
- GET /api/cart
- POST /api/orders
- GET /api/orders/my-orders
- POST /api/payments/create-checkout
- POST /api/payments/webhook

Detailed docs: `docs/api.md`
Postman collection: `postman/perfume-house-api.postman_collection.json`

## Stripe Webhook Local Testing
```bash
stripe listen --forward-to localhost:5000/api/payments/webhook
```

# Perfume House API Documentation

## Base URL
`http://localhost:5000/api`

## Authentication
Use bearer token:
`Authorization: Bearer <token>`

## Core Endpoints

### Auth
- POST /auth/register
- POST /auth/login
- POST /auth/google
- POST /auth/logout

### Users
- GET /users/me
- GET /users/customers (admin)

### Products
- GET /products
- GET /products/:slug
- POST /products (admin, multipart)
- PUT /products/:id (admin, multipart)
- DELETE /products/:id (admin)

Supported query params for GET /products:
- search
- category
- featured
- status
- page
- limit
- sortBy
- sortOrder

### Cart
- POST /cart/add
- GET /cart
- DELETE /cart/clear

### Wishlist
- GET /wishlist
- POST /wishlist/add
- DELETE /wishlist/:productId

### Orders
- POST /orders
- GET /orders/my-orders
- GET /orders/:id
- GET /orders (admin)
- PATCH /orders/:id/status (admin)

### Payments
- POST /payments/create-checkout
- POST /payments/webhook

### Ads
- GET /ads
- POST /ads (admin)
- PUT /ads/:id (admin)
- DELETE /ads/:id (admin)

### Notifications
- POST /notifications/whatsapp/send (admin)

## Standard Response
```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {}
}
```

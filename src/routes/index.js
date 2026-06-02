const express = require('express');
const authRoutes = require('../modules/auth/routes/auth.routes');
const userRoutes = require('../modules/users/routes/user.routes');
const productRoutes = require('../modules/products/routes/product.routes');
const cartRoutes = require('../modules/cart/routes/cart.routes');
const wishlistRoutes = require('../modules/wishlist/routes/wishlist.routes');
const orderRoutes = require('../modules/orders/routes/order.routes');
const paymentRoutes = require('../modules/payments/routes/payment.routes');
const adRoutes = require('../modules/ads/routes/ad.routes');
const notificationRoutes = require('../modules/notifications/routes/notification.routes');
const registerGuestRoutes = require('../modules/register-guest/routes/registerGuest.routes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/products', productRoutes);
router.use('/cart', cartRoutes);
router.use('/wishlist', wishlistRoutes);
router.use('/orders', orderRoutes);
router.use('/payments', paymentRoutes);
router.use('/ads', adRoutes);
router.use('/notifications', notificationRoutes);
router.use('/register-guest', registerGuestRoutes);

module.exports = router;

const stripe = require('../../../config/stripe');
const Cart = require('../../cart/models/cart.model');
const User = require('../../users/models/user.model');
const Order = require('../../orders/models/order.model');
const orderService = require('../../orders/services/order.service');
const ApiError = require('../../../utils/apiError');
const env = require('../../../config/env');
const { sendWhatsAppMessage } = require('../../../services/whatsapp.service');

const createCheckoutSession = async (user, payload) => {
  if (!stripe) {
    throw new ApiError('Stripe is not configured', 500);
  }

  const cart = await Cart.findOne({ userId: user._id }).populate('items.productId');
  if (!cart || cart.items.length === 0) {
    throw new ApiError('Cart is empty', 400);
  }

  const line_items = cart.items.map((item) => ({
    price_data: {
      currency: 'usd',
      product_data: {
        name: item.productId.name
      },
      unit_amount: Math.round(item.priceSnapshot * 100)
    },
    quantity: item.quantity
  }));

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    payment_method_types: ['card'],
    line_items,
    metadata: {
      userId: String(user._id),
      address: payload.address,
      phone: payload.phone,
      shippingFee: String(payload.shippingFee || 0)
    },
    success_url: `${env.frontendUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${env.frontendUrl}/checkout/cancel`
  });

  return {
    id: session.id,
    url: session.url
  };
};

const handleStripeWebhook = async (event) => {
  if (event.type !== 'checkout.session.completed') {
    return { handled: false };
  }

  const session = event.data.object;

  const existing = await Order.findOne({ 'paymentDetails.sessionId': session.id });
  if (existing) {
    return { handled: true, orderId: existing._id };
  }

  const user = await User.findById(session.metadata.userId);
  if (!user) {
    throw new ApiError('User not found for payment webhook', 404);
  }

  const order = await orderService.createOrderFromCart(
    user,
    {
      address: session.metadata.address,
      phone: session.metadata.phone,
      shippingFee: Number(session.metadata.shippingFee || 0),
      paymentMethod: 'stripe'
    },
    {
      paymentStatus: 'paid',
      orderStatus: 'paid',
      paymentDetails: {
        sessionId: session.id,
        paymentIntent: session.payment_intent || ''
      }
    }
  );

  await sendWhatsAppMessage({
    to: order.phone,
    body: `Payment successful for order ${order._id}.`
  });

  return { handled: true, orderId: order._id };
};

module.exports = { createCheckoutSession, handleStripeWebhook };

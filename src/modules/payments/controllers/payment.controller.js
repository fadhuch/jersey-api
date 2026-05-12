const asyncHandler = require('../../../utils/asyncHandler');
const { successResponse } = require('../../../utils/apiResponse');
const env = require('../../../config/env');
const stripe = require('../../../config/stripe');
const ApiError = require('../../../utils/apiError');
const paymentService = require('../services/payment.service');

const createCheckout = asyncHandler(async (req, res) => {
  const data = await paymentService.createCheckoutSession(req.user, req.body);
  return successResponse(res, 'Checkout session created successfully', data, 201);
});

const webhook = asyncHandler(async (req, res) => {
  if (!stripe || !env.stripeWebhookSecret) {
    throw new ApiError('Stripe webhook is not configured', 500);
  }

  const signature = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, signature, env.stripeWebhookSecret);
  } catch (err) {
    throw new ApiError(`Webhook signature verification failed: ${err.message}`, 400);
  }

  const result = await paymentService.handleStripeWebhook(event);
  return successResponse(res, 'Webhook processed', result);
});

module.exports = { createCheckout, webhook };

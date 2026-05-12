const express = require('express');
const controller = require('../controllers/payment.controller');
const { authenticate } = require('../../../middlewares/authMiddleware');
const validateRequest = require('../../../middlewares/validateRequest');
const { createCheckoutSchema } = require('../validations/payment.validation');

const router = express.Router();

router.post('/create-checkout', authenticate, validateRequest(createCheckoutSchema), controller.createCheckout);

module.exports = router;

const express = require('express');
const controller = require('../controllers/order.controller');
const { authenticate, authorizeAdmin } = require('../../../middlewares/authMiddleware');
const validateRequest = require('../../../middlewares/validateRequest');
const { createOrderSchema, updateOrderStatusSchema } = require('../validations/order.validation');

const router = express.Router();

router.use(authenticate);
router.post('/', validateRequest(createOrderSchema), controller.create);
router.get('/my-orders', controller.myOrders);
router.get('/:id', controller.single);
router.get('/', authorizeAdmin, controller.all);
router.patch('/:id/status', authorizeAdmin, validateRequest(updateOrderStatusSchema), controller.updateStatus);

module.exports = router;

const express = require('express');
const controller = require('../controllers/cart.controller');
const { authenticate } = require('../../../middlewares/authMiddleware');
const validateRequest = require('../../../middlewares/validateRequest');
const { addToCartSchema } = require('../validations/cart.validation');

const router = express.Router();

router.use(authenticate);
router.post('/add', validateRequest(addToCartSchema), controller.add);
router.get('/', controller.get);
router.delete('/clear', controller.clear);

module.exports = router;

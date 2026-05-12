const express = require('express');
const controller = require('../controllers/wishlist.controller');
const { authenticate } = require('../../../middlewares/authMiddleware');
const validateRequest = require('../../../middlewares/validateRequest');
const { wishlistItemSchema } = require('../validations/wishlist.validation');

const router = express.Router();

router.use(authenticate);
router.get('/', controller.get);
router.post('/add', validateRequest(wishlistItemSchema), controller.add);
router.delete('/:productId', controller.remove);

module.exports = router;

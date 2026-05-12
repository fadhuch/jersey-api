const express = require('express');
const controller = require('../controllers/product.controller');
const validateRequest = require('../../../middlewares/validateRequest');
const { productSchema, updateProductSchema } = require('../validations/product.validation');
const { authenticate, authorizeAdmin } = require('../../../middlewares/authMiddleware');
const upload = require('../../../middlewares/uploadMiddleware');
const parseJsonFields = require('../../../middlewares/parseJsonFields');

const router = express.Router();

router.get('/', controller.list);
router.get('/:slug', controller.single);

router.post('/', authenticate, authorizeAdmin, upload.array('images', 5), parseJsonFields(['attributes']), validateRequest(productSchema), controller.create);
router.put('/:id', authenticate, authorizeAdmin, upload.array('images', 5), parseJsonFields(['attributes']), validateRequest(updateProductSchema), controller.update);
router.delete('/:id', authenticate, authorizeAdmin, controller.remove);

module.exports = router;

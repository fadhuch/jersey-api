const express = require('express');
const controller = require('../controllers/ad.controller');
const { authenticate, authorizeAdmin } = require('../../../middlewares/authMiddleware');
const validateRequest = require('../../../middlewares/validateRequest');
const { adSchema, updateAdSchema } = require('../validations/ad.validation');

const router = express.Router();

router.get('/', controller.list);
router.post('/', authenticate, authorizeAdmin, validateRequest(adSchema), controller.create);
router.put('/:id', authenticate, authorizeAdmin, validateRequest(updateAdSchema), controller.update);
router.delete('/:id', authenticate, authorizeAdmin, controller.remove);

module.exports = router;

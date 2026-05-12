const express = require('express');
const controller = require('../controllers/notification.controller');
const { authenticate, authorizeAdmin } = require('../../../middlewares/authMiddleware');
const validateRequest = require('../../../middlewares/validateRequest');
const { sendWhatsappSchema } = require('../validations/notification.validation');

const router = express.Router();

router.post('/whatsapp/send', authenticate, authorizeAdmin, validateRequest(sendWhatsappSchema), controller.sendWhatsapp);

module.exports = router;

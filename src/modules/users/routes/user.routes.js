const express = require('express');
const controller = require('../controllers/user.controller');
const { authenticate, authorizeAdmin } = require('../../../middlewares/authMiddleware');

const router = express.Router();

router.get('/me', authenticate, controller.profile);
router.get('/customers', authenticate, authorizeAdmin, controller.customers);

module.exports = router;

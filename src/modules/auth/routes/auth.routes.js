const express = require('express');
const controller = require('../controllers/auth.controller');
const validateRequest = require('../../../middlewares/validateRequest');
const { registerSchema, loginSchema, googleSchema } = require('../validations/auth.validation');

const router = express.Router();

router.post('/register', validateRequest(registerSchema), controller.register);
router.post('/login', validateRequest(loginSchema), controller.login);
router.post('/google', validateRequest(googleSchema), controller.google);
router.post('/logout', controller.logout);

module.exports = router;

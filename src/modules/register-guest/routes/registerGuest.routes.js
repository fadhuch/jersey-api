const express = require('express');
const controller = require('../controllers/registerGuest.controller');
const validateRequest = require('../../../middlewares/validateRequest');
const { createRegisterGuestSchema } = require('../validations/registerGuest.validation');

const router = express.Router();

router.post('/', validateRequest(createRegisterGuestSchema), controller.create);
router.get('/', controller.list);

module.exports = router;

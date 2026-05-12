const asyncHandler = require('../../../utils/asyncHandler');
const { successResponse } = require('../../../utils/apiResponse');
const notificationService = require('../services/notification.service');

const sendWhatsapp = asyncHandler(async (req, res) => {
  const data = await notificationService.sendManualWhatsApp(req.body);
  return successResponse(res, 'WhatsApp notification sent', data || {});
});

module.exports = { sendWhatsapp };

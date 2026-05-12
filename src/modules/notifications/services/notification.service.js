const { sendWhatsAppMessage } = require('../../../services/whatsapp.service');

const sendManualWhatsApp = async ({ to, body }) => {
  return sendWhatsAppMessage({ to, body });
};

module.exports = { sendManualWhatsApp };

const axios = require('axios');
const env = require('../config/env');
const logger = require('../utils/logger');

const sendWhatsAppMessage = async ({ to, body }) => {
  if (!env.whatsappToken || !env.whatsappPhoneNumberId) {
    logger.warn('WhatsApp credentials not configured, skipping notification');
    return null;
  }

  const url = `https://graph.facebook.com/v19.0/${env.whatsappPhoneNumberId}/messages`;

  const payload = {
    messaging_product: 'whatsapp',
    to,
    type: 'text',
    text: { body }
  };

  const response = await axios.post(url, payload, {
    headers: {
      Authorization: `Bearer ${env.whatsappToken}`,
      'Content-Type': 'application/json'
    }
  });

  return response.data;
};

module.exports = { sendWhatsAppMessage };

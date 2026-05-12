const { z } = require('zod');

const sendWhatsappSchema = z.object({
  to: z.string().min(6),
  body: z.string().min(2)
});

module.exports = { sendWhatsappSchema };

const { z } = require('zod');

const createCheckoutSchema = z.object({
  address: z.string().min(5),
  phone: z.string().min(5),
  shippingFee: z.coerce.number().nonnegative().optional().default(0)
});

module.exports = { createCheckoutSchema };

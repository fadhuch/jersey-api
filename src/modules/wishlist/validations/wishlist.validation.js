const { z } = require('zod');

const wishlistItemSchema = z.object({
  productId: z.string().min(1)
});

module.exports = { wishlistItemSchema };

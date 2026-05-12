const { z } = require('zod');

const createOrderSchema = z.object({
  address: z.string().min(5),
  phone: z.string().min(5),
  shippingFee: z.coerce.number().nonnegative().optional().default(0),
  paymentMethod: z.enum(['cod', 'stripe'])
});

const updateOrderStatusSchema = z.object({
  orderStatus: z.enum(['pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled']),
  paymentStatus: z.enum(['pending', 'paid', 'failed', 'refunded']).optional()
});

module.exports = { createOrderSchema, updateOrderStatusSchema };

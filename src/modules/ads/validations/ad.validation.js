const { z } = require('zod');

const adSchema = z.object({
  title: z.string().min(2),
  imageUrl: z.string().url(),
  redirectUrl: z.string().url(),
  position: z.string().min(1),
  status: z.enum(['active', 'inactive']).optional().default('active'),
  startDate: z.coerce.date(),
  endDate: z.coerce.date()
});

const updateAdSchema = adSchema.partial();

module.exports = { adSchema, updateAdSchema };

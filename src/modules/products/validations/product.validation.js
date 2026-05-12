const { z } = require('zod');

const productSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional().default(''),
  shortDescription: z.string().optional().default(''),
  price: z.coerce.number().nonnegative(),
  salePrice: z.coerce.number().nonnegative().optional(),
  stock: z.coerce.number().int().nonnegative(),
  category: z.string().min(2),
  attributes: z.record(z.any()).optional().default({}),
  status: z.enum(['active', 'inactive']).optional().default('active'),
  featured: z.coerce.boolean().optional().default(false)
});

const updateProductSchema = productSchema.partial();

module.exports = { productSchema, updateProductSchema };

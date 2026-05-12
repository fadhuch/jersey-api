const { z } = require('zod');

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional().default(''),
  password: z.string().min(6)
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

const googleSchema = z.object({
  idToken: z.string().min(10)
});

module.exports = { registerSchema, loginSchema, googleSchema };

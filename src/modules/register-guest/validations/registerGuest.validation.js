const { z } = require('zod');

const createRegisterGuestSchema = z
  .object({
    name: z.string().min(1),
    numberOfGuests: z.coerce.number().int().positive().optional(),
    numberofguests: z.coerce.number().int().positive().optional(),
    attendingEvent: z.string().min(1).optional(),
    attendingevent: z.string().min(1).optional(),
    message: z.string().min(1)
  })
  .superRefine((data, ctx) => {
    if (data.numberOfGuests === undefined && data.numberofguests === undefined) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'numberOfGuests or numberofguests is required',
        path: ['numberOfGuests']
      });
    }

    if (data.attendingEvent === undefined && data.attendingevent === undefined) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'attendingEvent or attendingevent is required',
        path: ['attendingEvent']
      });
    }
  })
  .transform((data) => ({
    name: data.name,
    numberOfGuests: data.numberOfGuests ?? data.numberofguests,
    attendingEvent: data.attendingEvent ?? data.attendingevent,
    message: data.message
  }));

module.exports = { createRegisterGuestSchema };

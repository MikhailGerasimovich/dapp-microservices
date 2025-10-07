import { z } from 'zod';

export const bidSchema = z.object({
  id: z.number(),
  amount: z.number(),
  userId: z.number(),
});

export type BidSchema = z.infer<typeof bidSchema>;
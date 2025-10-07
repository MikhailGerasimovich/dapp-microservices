import { z } from 'zod';

export const resetPasswordSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export type ResetPasswordSchema = z.infer<typeof resetPasswordSchema>;
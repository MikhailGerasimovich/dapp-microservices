import { z } from 'zod';

export const requestResetPasswordSchema = z.object({
  email: z.string().email(),
});

export type RequestResetPasswordSchema = z.infer<
  typeof requestResetPasswordSchema
>;
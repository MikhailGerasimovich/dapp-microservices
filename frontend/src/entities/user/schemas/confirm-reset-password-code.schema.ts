import { z } from 'zod';

export const confirmResetPasswordCodeSchema = z.object({
  email: z.string().email(),
  code: z.string(),
});

export type ConfirmResetPasswordCodeSchema = z.infer<
  typeof confirmResetPasswordCodeSchema
>;

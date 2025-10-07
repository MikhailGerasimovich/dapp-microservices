import { Gender } from '@/entities';
import { z } from 'zod';

export const userSchema = z.object({
  id: z.number(),
  firstName: z.string(),
  lastName: z.string().nullable(),
  email: z.string(),
  dateOfBirth: z.date(),
  country: z.string().nullable(),
  gender: z.nativeEnum(Gender),
  walletAddress: z.string().nullable(),
});

export const userResponseSchema = userSchema.extend({
  dateOfBirth: z.string().transform((str) => new Date(str)),
});

export type UserSchema = z.infer<typeof userSchema>;
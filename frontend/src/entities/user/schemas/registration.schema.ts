import { z } from 'zod';
import { Gender } from '../types';

export const registrationSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  firstName: z.string().min(1),
  lastName: z.string().optional(),
  dateOfBirth: z.date(),
  gender: z.nativeEnum(Gender),
  allowAdvertising: z.boolean().optional().default(false),
});

export type RegistrationSchema = z.infer<typeof registrationSchema>;
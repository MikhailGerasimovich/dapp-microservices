import { z } from 'zod';

export const notificationSchema = z.object({
  id: z.number(),
  message: z.string(),
  createdAt: z.date(),
  isRead: z.boolean(),
});

export const notificationResponseSchema = notificationSchema.extend({
  createdAt: z.string().transform((str) => new Date(str)),
});

export type NotificationSchema = z.infer<typeof notificationSchema>;
export type NotificationResponseSchema = z.infer<
  typeof notificationResponseSchema
>;

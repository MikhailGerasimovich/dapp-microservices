import { z } from 'zod';
import { notificationResponseSchema, notificationSchema } from './notification.schema';

export const notificationsSchema = z.object({
  notifications: z.array(notificationSchema),
  unreadCount: z.number(),
});

export const notificationsResponseSchema = notificationsSchema.extend({
  notifications: z.array(notificationResponseSchema),
});

export type NotificationsSchema = z.infer<typeof notificationsSchema>;
export type NotificationsResponseSchema = z.infer<
  typeof notificationsResponseSchema
>;
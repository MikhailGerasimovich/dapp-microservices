import { type NotificationSchema } from '@/entities';
import { NotificationItem } from './components';
import type { RefObject } from 'react';

interface NotificationListProps {
  notifications: NotificationSchema[];
  ref: RefObject<HTMLDivElement | null>;
}

export function NotificationList({ ref, notifications }: NotificationListProps) {
  return (
    <div
      ref={ref}
      className="flex flex-col gap-2 absolute top-8 right-0 max-h-96 overflow-y-auto bg-white rounded-lg shadow-lg p-4 min-w-64"
    >
      {notifications.length === 0 && (
        <div className="text-center text-gray-500">No notifications</div>
      )}
      {notifications.map((notification) => (
        <NotificationItem key={notification.id} {...notification} />
      ))}
    </div>
  );
}

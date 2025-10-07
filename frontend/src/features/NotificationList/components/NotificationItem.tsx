import { type NotificationSchema } from '@/entities';
import { twMerge } from 'tailwind-merge';

export function NotificationItem({
  createdAt,
  isRead,
  message,
}: NotificationSchema) {
  const date = new Date(createdAt).toLocaleString();
  const badgeClassName = twMerge(
    'min-w-5 min-h-5 rounded-full',
    !isRead && 'bg-primary-500',
  );
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className={badgeClassName} />
        <div className="flex flex-col">
          <p className="text-sm font-medium">{message}</p>
          <p className="text-xs text-gray-500">{date}</p>
        </div>
      </div>
    </div>
  );
}

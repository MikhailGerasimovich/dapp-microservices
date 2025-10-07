import { NotificationList } from '@/features';
import { useNotificationsSocket, useReadNotifications } from '@/entities';
import { NotificationIcon, useClickOutside } from '@/shared';
import { useRef, useState } from 'react';

export function Notifications() {
  const [isOpen, setIsOpen] = useState(false);
  const { notifications, unreadCount } = useNotificationsSocket();
  const { mutate: readNotifications } = useReadNotifications();
  const listRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<SVGSVGElement>(null);

  const handleClickOutside = () => {
    setIsOpen(false);
    if (unreadCount > 0) {
      readNotifications();
    }
  };

  useClickOutside({
    refs: [listRef, iconRef],
    callback: handleClickOutside,
  });

  const handleIconClick = () => {
    setIsOpen((prev) => {
      const newState = !prev;

      if (unreadCount > 0 && prev) {
        readNotifications();
      }

      return newState;
    });
  };

  return (
    <div className="flex items-center gap-2 relative">
      <div className="relative w-6 h-6">
        <NotificationIcon
          ref={iconRef}
          className="w-6 h-6 cursor-pointer"
          onClick={handleIconClick}
        />
        {unreadCount > 0 && (
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary-500 rounded-full text-white text-xs flex items-center justify-center">
            {unreadCount}
          </div>
        )}
      </div>
      {isOpen && (
        <NotificationList ref={listRef} notifications={notifications} />
      )}
    </div>
  );
}

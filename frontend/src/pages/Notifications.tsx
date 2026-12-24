import { pluralize } from "@/lib/pluralize";
import Button from "@/components/ui/Button";
import { useState } from "react";
import StatusMessage from "@/components/ui/StatusMessage";
import { DEMO_NOTIFICATIONS } from "@/features/notifications/demoNotifications";
import NotificationItem from "@/features/notifications/NotificationItem";

export default function Notifications() {
  const [unread, setUnread] = useState(() =>
    DEMO_NOTIFICATIONS.filter((notification) => !notification.header.is_read),
  );

  return (
    <div className="flex h-screen w-xl flex-col">
      <div className="flex h-fit flex-row items-center justify-between gap-4 border-b border-gray-600 p-4">
        <h1 className="text-2xl font-bold">
          {pluralize(unread.length, "new notification")}
        </h1>
        {unread.length > 0 && (
          <Button variant="outline" onClick={() => setUnread([])}>
            Mark all as read
          </Button>
        )}
      </div>
      {unread.length > 0 ? (
        <ul className="min-h-0 flex-1 overflow-y-auto no-scrollbar">
          {unread.map((notification) => (
            <NotificationItem key={notification.header.id} {...notification} />
          ))}
        </ul>
      ) : (
        <StatusMessage tone="empty" message="Yaaay!! All caught up..." className="flex-1" />
      )}
    </div>
  );
}

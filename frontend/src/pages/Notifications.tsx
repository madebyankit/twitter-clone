import { NOTIFICATIONS } from "@/data/Notifications";
import { useEffect, useState } from "react";
import Notification from "@/components/layout/Notification";
import type { Notification as Notify } from "@/types/Notification";

export default function Notifications() {
  const [notifications, setNotifications] = useState<Notify[]>([]);

  useEffect(() => {
    let unreadNotification: Notify[] = [];
    unreadNotification = NOTIFICATIONS.filter((n) => n.header.is_read == false);
    setNotifications(unreadNotification);
  }, []);

  return (
    <div className="h-screen min-w-xl w-fit flex flex-col">
      <div className="h-fit flex flex-row items-center justify-between p-4 border-b border-gray-600">
        <p className="font-bold text-2xl">10 New Pending Notifications</p>
        <button
          className="bg-black text-white rounded-lg font-bold transform hover:-translate-y-1 transition duration-400"
          onClick={() => setNotifications([])}
        >
          Mark as read
        </button>
      </div>
      {notifications && notifications.length > 0 ? (
        <div className="flex flex-col flex-1 h-full min-w-xl overflow-y-scroll no-scrollbar">
          {notifications.map((notify) => {
            return <Notification key={notify.header.id} {...notify} />;
          })}
        </div>
      ) : (
        <div className="h-screen flex items-center justify-center">
          Yaaay!! All caught up...
        </div>
      )}
    </div>
  );
}

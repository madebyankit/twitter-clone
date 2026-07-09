import NotificationHeader from "@/components/sections/NotificationHeader";
import NotificationContent from "@/components/sections/NotificationContent";
import type { Notification } from "@/types/Notification";

export default function Post({ header, content }: Notification) {
  return (
    <div className="w-full">
      {/* Post Card Container */}
      <article className="max-w-xl border-b border-gray-600 overflow-hidden tracking-wide">
        <NotificationHeader {...header} />
        <NotificationContent {...content} />
      </article>
    </div>
  );
}

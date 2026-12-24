import Avatar from "@/components/ui/Avatar";
import { formatRelativeTime } from "@/lib/time";
import type { Notification } from "@/features/notifications/demoNotifications";

export default function NotificationItem({ header, content }: Notification) {
  return (
    <li className="border-b border-white/10 tracking-wide">
      <div className="flex items-center gap-3 p-4">
        <Avatar name={header.name} src={header.profile_img_url} />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{header.name}</p>
          <p className="truncate text-xs text-zinc-400">
            @{header.username} ·{" "}
            <time dateTime={header.time}>{formatRelativeTime(header.time)}</time>
          </p>
        </div>
      </div>
      <div className="flex flex-row items-center gap-4 pb-4 pl-4 pr-4">
        <p className="grow text-sm leading-relaxed text-zinc-300">{content.text}</p>
        {content.img && (
          <img className="size-12 rounded object-cover" src={content.img} alt="" loading="lazy" />
        )}
      </div>
    </li>
  );
}

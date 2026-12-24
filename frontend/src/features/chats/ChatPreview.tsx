import type { MessageRead } from "@/api-client";
import Avatar from "@/components/ui/Avatar";
import { formatRelativeTime } from "@/lib/time";

interface ChatPreviewProps {
  name: string;
  profileImgUrl?: string | null;
  unreadCount: number;
  lastMessage?: MessageRead;
}

export default function ChatPreview({
  name,
  profileImgUrl,
  unreadCount,
  lastMessage,
}: ChatPreviewProps) {
  return (
    <div className="flex items-center gap-3 p-4">
      <Avatar name={name} src={profileImgUrl} className="size-12" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate font-medium">{name}</p>
          {lastMessage && (
            <time dateTime={lastMessage.created_at} className="shrink-0 text-xs text-gray-400">
              {formatRelativeTime(lastMessage.created_at)}
            </time>
          )}
        </div>
        <div className="mt-1 flex items-center justify-between gap-2">
          <p className="truncate text-sm text-gray-400">
            {lastMessage?.text ?? "No messages yet"}
          </p>
          {unreadCount > 0 && (
            <span
              aria-label={`${unreadCount} unread`}
              className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500 px-1.5 text-xs text-white"
            >
              {unreadCount}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

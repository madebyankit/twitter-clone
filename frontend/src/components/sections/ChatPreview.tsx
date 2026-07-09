import type { ChatPreview } from "@/types/Chat";

export default function ChatPreview({
  name,
  profile_img_url,
  unread_count,
  text,
  created_at,
}: ChatPreview) {
  return (
    <div className="flex p-4 items-center gap-2 hover:bg-gray-900 cursor-pointer">
      <img
        src={profile_img_url}
        alt={name}
        className="w-12 h-12 rounded-full object-cover"
      />

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <p className="font-medium">{name}</p>

          <p className="text-xs text-gray-400">
            {new Date(created_at).toLocaleDateString()}
          </p>
        </div>

        <div className="flex items-center justify-between mt-1">
          <p className="text-sm text-gray-400 truncate">{text}</p>

          {unread_count > 0 && (
            <span className="ml-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-gray-500 text-xs text-white">
              {unread_count}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

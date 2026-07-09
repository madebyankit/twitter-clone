import MenuDots from "../ui/Icons/MenuDots";
import type { NotificationHeader } from "@/types/Notification";

export default function NotificationHeader({
  name,
  username,
  profile_img_url,
  time,
}: NotificationHeader) {
  return (
    <div className="flex items-center justify-between grow p-4">
      <div className="flex items-center space-x-3">
        {/* User Avatar */}
        {profile_img_url ? (
          <img
            className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-100"
            src={profile_img_url}
            alt="User avatar"
          />
        ) : (
          <span className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-100">
            TT
          </span>
        )}
        <div>
          <h3 className="text-sm font-semibold text-white-900 hover:underline cursor-pointer">
            {name}
          </h3>
          <p className="text-xs text-gray-300">
            @{username} · {new Date(time).toLocaleDateString()}
          </p>
        </div>
      </div>
      {/* More Options Button */}
      <button
        className="text-gray-400 hover:text-gray-600 p-1.5 rounded-full hover:bg-gray-50 transition-colors"
        aria-label="More options"
      >
        <MenuDots />
      </button>
    </div>
  );
}

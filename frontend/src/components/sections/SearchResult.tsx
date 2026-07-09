import type { SearchResult } from "@/types/User";
import { useNavigate } from "react-router-dom";
import ChevIcon from "../ui/Icons/Chev";

export default function SearchResult({
  name,
  username,
  profile_img_url,
  follower_count,
}: SearchResult) {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-between p-4 border-b border-gray-600">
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
            @{username} - {follower_count} followers.
          </p>
        </div>
      </div>

      <button
        className="text-gray-400 hover:text-gray-600 p-1.5 rounded-full hover:bg-gray-50 transition-colors"
        aria-label="Go to user"
        onClick={() => navigate(`/profile/${username}`)}
      >
        <ChevIcon />
      </button>
    </div>
  );
}

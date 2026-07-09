import CommentIcon from "@/components/ui/Icons/CommentIcon";
import HeartIcon from "@/components/ui/Icons/HeartIcon";
import ShareIcon from "@/components/ui/Icons/ShareIcon";
import type { PostMetric } from "@/types/Post";

export default function PostEngagement({
  like_count,
  comment_count,
  retweet_count,
}: PostMetric) {
  return (
    <>
      <div className="flex items-center justify-between px-2 py-1 text-gray-600 font-medium text-sm">
        {/* Like Button */}
        <button className="flex items-center justify-center space-x-2 flex-1 py-2 hover:bg-white/8 hover:text-red-500 rounded transition-colors group">
          <HeartIcon />
          <span className="hover:underline">{like_count}</span>
        </button>
        {/* Comment Button */}
        <button className="flex items-center justify-center space-x-2 flex-1 py-2 hover:bg-white/8 hover:text-blue-600 rounded transition-colors">
          <CommentIcon />
          <span className="hover:underline">{comment_count}</span>
        </button>
        {/* Share Button */}
        <button className="flex items-center justify-center space-x-2 flex-1 py-2 hover:bg-white/8 hover:text-green-600 rounded transition-colors">
          <ShareIcon />
          <span className="hover:underline">{retweet_count}</span>
        </button>
      </div>
    </>
  );
}

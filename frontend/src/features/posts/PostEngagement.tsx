import type { PostMetric } from "@/api-client";
import { pluralize } from "@/lib/pluralize";
import CommentIcon from "@/components/ui/Icons/CommentIcon";
import HeartIcon from "@/components/ui/Icons/HeartIcon";
import ShareIcon from "@/components/ui/Icons/ShareIcon";

// shortcut: counts only; liking and resharing have no backend yet, so these are not buttons. Make them buttons when they do.
export default function PostEngagement({
  like_count,
  comment_count,
  retweet_count,
}: PostMetric) {
  return (
    <div className="flex items-center justify-between px-2 py-1 text-sm font-medium text-gray-500">
      <span className="flex flex-1 items-center justify-center gap-2 py-2" aria-label={pluralize(like_count, "like")}>
        <HeartIcon />
        <span aria-hidden="true">{like_count}</span>
      </span>
      <span className="flex flex-1 items-center justify-center gap-2 py-2" aria-label={pluralize(comment_count, "comment")}>
        <CommentIcon />
        <span aria-hidden="true">{comment_count}</span>
      </span>
      <span className="flex flex-1 items-center justify-center gap-2 py-2" aria-label={pluralize(retweet_count, "share")}>
        <ShareIcon />
        <span aria-hidden="true">{retweet_count}</span>
      </span>
    </div>
  );
}

import type { PostMetric } from "@/api-client";
import CommentIcon from "@/components/ui/Icons/CommentIcon";
import HeartIcon from "@/components/ui/Icons/HeartIcon";
import ShareIcon from "@/components/ui/Icons/ShareIcon";
import { pluralize } from "@/lib/pluralize";

// shortcut: counts only; liking and resharing have no backend yet, so these are not buttons. Make them buttons when they do.
export default function PostEngagement({ like_count, comment_count, retweet_count }: PostMetric) {
  const metrics = [
    { label: pluralize(comment_count, "comment"), count: comment_count, Icon: CommentIcon },
    { label: pluralize(retweet_count, "share"), count: retweet_count, Icon: ShareIcon },
    { label: pluralize(like_count, "like"), count: like_count, Icon: HeartIcon },
  ];
  return (
    <div className="flex max-w-sm items-center justify-between py-2 text-sm text-zinc-500">
      {metrics.map(({ label, count, Icon }) => (
        <span key={label} aria-label={label} className="flex items-center gap-1.5">
          <Icon />
          <span aria-hidden="true">{count}</span>
        </span>
      ))}
    </div>
  );
}

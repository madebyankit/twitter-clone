import type { CommentRead } from "@/api-client";
import Avatar from "@/components/ui/Avatar";

export default function CommentItem({ comment }: { comment: CommentRead }) {
  return (
    <li className="flex items-center gap-3 border-t border-gray-600 px-4 py-4">
      <Avatar name={comment.posted_by} src={comment.profile_img_url} className="size-8" />
      <div className="min-w-0">
        <p className="break-words text-sm font-medium">{comment.text}</p>
        <p className="text-xs text-gray-400">{comment.posted_by}</p>
      </div>
    </li>
  );
}

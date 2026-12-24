import type { CommentRead } from "@/api-client";
import Avatar from "@/components/ui/Avatar";

export default function CommentItem({ comment }: { comment: CommentRead }) {
  return (
    <li className="flex items-start gap-3 border-t border-white/10 px-4 py-3">
      <Avatar name={comment.posted_by} src={comment.profile_img_url} className="size-9" />
      <div className="min-w-0">
        <p className="text-sm font-semibold text-zinc-100">{comment.posted_by}</p>
        <p className="break-words text-[15px] text-zinc-200">{comment.text}</p>
      </div>
    </li>
  );
}

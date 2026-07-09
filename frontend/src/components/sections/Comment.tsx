import type { Comment } from "@/types/Post";

export default function Comment({ comment }: { comment: Comment }) {
  return (
    <div className="flex px-4 py-6 gap-2 items-center border-t border-gray-600">
      <div className="w-9 h-9 rounded-full flex items-center justify-center">
        <img
          src={comment.profile_img_url}
          alt="User Avatar"
          className="w-8 h-8 rounded-full"
        />
      </div>
      <div className="flex flex-col h-fit">
        <span className="text-sm font-medium">{comment.text}</span>
        <span className="text-xs text-gray-400">{comment.posted_by}</span>
      </div>
    </div>
  );
}

import type { PostRead } from "@/api-client";
import { cn } from "@/lib/cn";
import PostContent from "@/features/posts/PostContent";
import PostEngagement from "@/features/posts/PostEngagement";
import PostHeader from "@/features/posts/PostHeader";

interface PostCardProps {
  post: PostRead;
  isSelected: boolean;
  onSelect: (postId: number) => void;
}

export default function PostCard({ post, isSelected, onSelect }: PostCardProps) {
  return (
    <article
      className={cn(
        "w-full border-b border-gray-600 tracking-wide transition-colors",
        isSelected ? "bg-white/5" : "hover:bg-white/[0.03]",
      )}
    >
      <PostHeader {...post.header} />
      {/* The body is the click target for opening comments; the author link above stays a plain link. */}
      <button
        type="button"
        onClick={() => onSelect(post.header.id)}
        aria-expanded={isSelected}
        aria-label={`Show comments for ${post.header.name}'s post`}
        className="block w-full cursor-pointer text-left"
      >
        <PostContent {...post.content} />
      </button>
      <PostEngagement {...post.metric} />
    </article>
  );
}

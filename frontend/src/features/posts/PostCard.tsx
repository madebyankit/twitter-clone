import { Link } from "react-router-dom";
import type { PostRead } from "@/api-client";
import Avatar from "@/components/ui/Avatar";
import { cn } from "@/lib/cn";
import { formatRelativeTime } from "@/lib/time";
import PostEngagement from "@/features/posts/PostEngagement";

interface PostCardProps {
  post: PostRead;
  isSelected: boolean;
  onSelect: (postId: number) => void;
}

export default function PostCard({ post, isSelected, onSelect }: PostCardProps) {
  const { header, content } = post;
  const profileUrl = `/profile/${header.username}`;

  return (
    <article
      className={cn(
        "flex gap-3 border-b border-white/10 px-4 pt-3 transition-colors",
        isSelected ? "bg-white/[0.04]" : "hover:bg-white/[0.02]",
      )}
    >
      <Link to={profileUrl} tabIndex={-1} className="shrink-0">
        <Avatar name={header.name} src={header.profile_img_url} className="size-11" />
      </Link>
      <div className="min-w-0 flex-1">
        <p className="flex min-w-0 items-baseline gap-1 text-[15px]">
          <Link to={profileUrl} className="truncate font-semibold text-zinc-100 hover:underline">
            {header.name}
          </Link>
          <span className="truncate text-zinc-500">@{header.username}</span>
          <span aria-hidden="true" className="text-zinc-600">·</span>
          <time
            dateTime={header.created_at}
            title={new Date(header.created_at).toLocaleString()}
            className="shrink-0 text-zinc-500"
          >
            {formatRelativeTime(header.created_at)}
          </time>
        </p>
        {/* The body opens the comments; the author links above stay plain links. */}
        <button
          type="button"
          onClick={() => onSelect(header.id)}
          aria-expanded={isSelected}
          aria-label={`Show comments for ${header.name}'s post`}
          className="mt-0.5 block w-full cursor-pointer text-left"
        >
          <p className="whitespace-pre-wrap break-words text-[15px] leading-relaxed text-zinc-200">{content.tweet}</p>
          {content.post_img_url && (
            <img
              src={content.post_img_url}
              alt="Image attached to the post"
              loading="lazy"
              className="mt-3 max-h-96 w-full rounded-2xl border border-white/10 object-cover"
            />
          )}
        </button>
        <PostEngagement {...post.metric} />
      </div>
    </article>
  );
}

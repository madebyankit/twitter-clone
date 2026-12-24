import type { PostContent as PostContentData } from "@/api-client";

export default function PostContent({ tweet, post_img_url }: PostContentData) {
  return (
    <>
      <p className="whitespace-pre-wrap break-words px-4 pb-3 text-sm leading-relaxed text-gray-200">
        {tweet}
      </p>
      {post_img_url && (
        <div className="overflow-hidden border-y border-gray-800">
          <img
            className="h-64 w-full object-cover"
            src={post_img_url}
            alt="Image attached to the post"
            loading="lazy"
          />
        </div>
      )}
    </>
  );
}

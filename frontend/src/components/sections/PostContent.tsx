import type { PostContent } from "@/types/Post";

export default function PostContent({ tweet, post_img_url }: PostContent) {
  return (
    <>
      <div className="px-4 pb-3">
        <p className="text-sm text-gray-300 leading-relaxed">
          {tweet}
          <span className="text-blue-600 hover:underline cursor-pointer block mt-1">
            #tailwind #uidesign #webdev
          </span>
        </p>
      </div>
      {post_img_url && (
        <div className="bg-gray-50 border-y border-gray-100 cursor-pointer overflow-hidden">
          <img
            className="w-full h-64 object-cover hover:scale-[1.01] transition-transform duration-200"
            src={post_img_url}
            alt="Post attachment media preview"
          />
        </div>
      )}
    </>
  );
}

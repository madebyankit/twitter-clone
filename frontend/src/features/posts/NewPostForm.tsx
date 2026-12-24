import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm, useWatch } from "react-hook-form";
import { createPostMutation } from "@/api-client/@tanstack/react-query.gen";
import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";
import ImageIcon from "@/components/ui/Icons/ImageIcon";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { getErrorMessage } from "@/lib/api";
import { cn } from "@/lib/cn";
import { invalidateOperations } from "@/lib/query-client";
import {
  MAX_TWEET_LENGTH,
  NewPostSchema,
  type NewPostValues,
} from "@/features/posts/schemas";

export default function NewPostForm() {
  const { username, profile } = useCurrentUser();
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<NewPostValues>({
    resolver: zodResolver(NewPostSchema),
    defaultValues: { tweet: "", image: "" },
  });
  const tweet = useWatch({ control, name: "tweet" });
  const image = useWatch({ control, name: "image" });
  const fileName = image instanceof FileList ? image.item(0)?.name : undefined;
  const remaining = MAX_TWEET_LENGTH - tweet.length;

  const publish = useMutation({
    ...createPostMutation(),
    onSuccess: () => {
      reset();
      return invalidateOperations("getPosts", "getUserProfile");
    },
  });

  const submit = handleSubmit(({ tweet, image }) => {
    const file = image instanceof FileList ? image.item(0) : null;
    publish.mutate({ body: { tweet, image: file ?? undefined } });
  });
  const error =
    errors.tweet?.message ??
    errors.image?.message ??
    (publish.isError ? getErrorMessage(publish.error) : undefined);

  return (
    <form onSubmit={submit} className="flex gap-3 border-b border-gray-600 p-4">
      <Avatar name={profile?.name ?? username} src={profile?.profile_img_url} />
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <textarea
          {...register("tweet")}
          aria-label="What's happening?"
          aria-invalid={error ? true : undefined}
          aria-describedby="new-post-status"
          placeholder="What's happening?"
          rows={2}
          // Ctrl/Cmd + Enter posts, like most social apps.
          onKeyDown={(event) => {
            if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) submit();
          }}
          className="w-full resize-none bg-transparent pt-2 text-lg text-white placeholder:text-gray-500 focus:outline-none"
        />
        <div className="flex items-center justify-between gap-3 border-t border-gray-800 pt-3">
          <label className="flex min-w-0 cursor-pointer items-center gap-2 rounded-full px-2 py-1 text-sm text-indigo-300 hover:bg-indigo-500/10 focus-within:outline-2 focus-within:outline-indigo-500">
            <ImageIcon />
            <span className="truncate">{fileName ?? "Add image"}</span>
            <input
              {...register("image")}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
            />
          </label>
          <div className="flex shrink-0 items-center gap-3">
            <span
              aria-hidden="true"
              className={cn(
                "text-sm tabular-nums",
                remaining < 0 ? "text-red-400" : remaining <= 20 ? "text-amber-400" : "text-gray-500",
              )}
            >
              {remaining}
            </span>
            <Button type="submit" disabled={publish.isPending || remaining < 0} className="rounded-full px-4">
              {publish.isPending ? "Posting..." : "Post"}
            </Button>
          </div>
        </div>
        <p id="new-post-status" role={error ? "alert" : undefined} className="sr-only">
          {error ?? `${remaining} characters remaining`}
        </p>
        {error && (
          <p aria-hidden="true" className="text-xs text-red-500">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}

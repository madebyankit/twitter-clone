import Button from "@/components/ui/Button";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { createPostMutation } from "@/api-client/@tanstack/react-query.gen";
import Input from "@/components/ui/Input";
import { getErrorMessage } from "@/lib/api";
import { invalidateOperations } from "@/lib/query-client";
import { NewPostSchema, type NewPostValues } from "@/features/posts/schemas";

export default function NewPostForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewPostValues>({
    resolver: zodResolver(NewPostSchema),
    defaultValues: { tweet: "", image: "" },
  });
  const publish = useMutation({
    ...createPostMutation(),
    onSuccess: () => {
      reset();
      return invalidateOperations("getPosts", "getUserProfile");
    },
  });

  function onSubmit({ tweet, image }: NewPostValues) {
    const file = image instanceof FileList ? image.item(0) : null;
    publish.mutate({ body: { tweet, image: file ?? undefined } });
  }

  return (
    <div className="flex flex-col gap-2 border-b border-gray-600 p-4">
      <h2 className="text-base">Say what's on your mind</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
        <Input
          {...register("tweet")}
          type="text"
          aria-label="Post text"
          placeholder="I am thinking..."
          error={
            errors.tweet?.message ??
            (publish.isError ? getErrorMessage(publish.error) : undefined)
          }
        />
        <div className="flex flex-row items-end justify-between gap-4">
          <Input
            {...register("image")}
            type="file"
            aria-label="Attach an image"
            accept="image/jpeg,image/png,image/webp"
            error={errors.image?.message}
          />
          <Button type="submit" disabled={publish.isPending}>
            {publish.isPending ? "Posting..." : "Post"}
          </Button>
        </div>
      </form>
    </div>
  );
}

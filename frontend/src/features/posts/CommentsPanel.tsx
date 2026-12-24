import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import type { CommentRead } from "@/api-client";
import { createCommentMutation } from "@/api-client/@tanstack/react-query.gen";
import Input from "@/components/ui/Input";
import { getErrorMessage } from "@/lib/api";
import { invalidateOperations } from "@/lib/query-client";
import CommentItem from "@/features/posts/CommentItem";
import { CommentSchema, type CommentValues } from "@/features/posts/schemas";

interface CommentsPanelProps {
  postId: number;
  comments: CommentRead[];
}

export default function CommentsPanel({ postId, comments }: CommentsPanelProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CommentValues>({
    resolver: zodResolver(CommentSchema),
    defaultValues: { text: "" },
  });
  const addComment = useMutation({
    ...createCommentMutation(),
    onSuccess: () => {
      reset();
      return invalidateOperations("getPosts");
    },
  });

  return (
    <section aria-label="Comments" className="flex h-full w-xl flex-col border-l border-white/10 bg-zinc-950">
      <header className="flex h-14 shrink-0 items-center border-b border-white/10 px-4">
        <h2 className="text-lg font-bold">Comments</h2>
      </header>
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto no-scrollbar">
        {comments.length === 0 ? (
          <p className="flex flex-1 items-center justify-center text-sm text-zinc-400">
            No comments yet. Be the first one.
          </p>
        ) : (
          <ul className="mt-auto">
            {comments.map((comment) => (
              <CommentItem key={comment.id} comment={comment} />
            ))}
          </ul>
        )}
      </div>
      <form
        onSubmit={handleSubmit((values) =>
          addComment.mutate({ body: { post_id: postId, text: values.text } }),
        )}
        className="border-t border-white/10 px-4 py-6"
      >
        <Input
          {...register("text")}
          type="text"
          aria-label="Write a comment"
          placeholder="Join the conversation..."
          disabled={addComment.isPending}
          error={
            errors.text?.message ??
            (addComment.isError ? getErrorMessage(addComment.error) : undefined)
          }
        />
      </form>
    </section>
  );
}

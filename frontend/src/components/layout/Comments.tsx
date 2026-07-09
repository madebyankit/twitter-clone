import Input from "@/components/ui/Input";
import type { Comment as CommentType } from "@/types/Post";
import Comment from "../sections/Comment";
import { useEffect } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import {
  CommentSchema,
  type CommentType as CommentInputType,
} from "@/types/Input";
import { createComment } from "@/api/post";

export default function Comments({
  postId,
  comments,
}: {
  postId: number;
  comments: CommentType[];
}) {
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm<CommentInputType>({
    resolver: zodResolver(CommentSchema),
    defaultValues: {
      text: "",
    },
  });

  const onSubmit: SubmitHandler<CommentInputType> = async (data) => {
    try {
      const res = await createComment(postId, data.text);
      window.location.reload();
    } catch (error) {
      console.log("Could not post comment ", error);
      setError("text", {
        type: "manual",
        message: "Could not post comment",
      });
    }
  };

  useEffect(() => {
    if (isSubmitSuccessful) {
      reset();
    }
  }, [isSubmitSuccessful, reset]);

  return (
    <section className="h-screen flex flex-col min-w-xl">
      {/* Comments Window */}
      <div className="flex flex-col justify-end h-screen overflow-scroll scrollbar-none">
        {comments.length == 0 ? (
          <div className="h-screen w-full flex items-center justify-center">
            No comments yet. Be the first one.
          </div>
        ) : (
          comments.map((comment) => (
            <Comment key={comment.id} comment={comment} />
          ))
        )}
      </div>
      {/* Comments Input */}
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="h-fit px-4 py-6 border-t border-gray-600">
          <Input
            {...register("text")}
            type="text"
            placeholder="Join the conversation..."
            error={errors.text?.message}
          />
        </div>
      </form>
    </section>
  );
}

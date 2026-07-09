import Input from "@/components/ui/Input";
import { useEffect } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import { NewPostSchema, type NewPostType } from "@/types/Input";
import { createPost } from "@/api/post";

export default function NewPost() {
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitSuccessful, isSubmitting },
  } = useForm<NewPostType>({
    resolver: zodResolver(NewPostSchema),
    defaultValues: {
      tweet: "",
      image: "",
    },
  });

  const onSubmit: SubmitHandler<NewPostType> = async (data) => {
    try {
      const formData = new FormData();
      formData.append("tweet", data.tweet);
      if (data.image && data.image.length > 0) {
        formData.append("image", data.image.item(0) ?? "");
      }
      const res = await createPost(formData);
      window.location.reload();
    } catch (error) {
      console.log("Could not post tweet ", error);
      setError("tweet", {
        type: "manual",
        message: "Could not post tweet",
      });
    }
  };

  useEffect(() => {
    if (isSubmitSuccessful) {
      reset();
    }
  }, [isSubmitSuccessful, reset]);

  return (
    <div className="flex flex-col p-4 gap-2 border-b border-gray-600 ">
      <span>Say what's on your mind</span>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
        <Input
          {...register("tweet")}
          type="text"
          placeholder="I am thinking..."
          error={errors.tweet?.message}
        />
        <div className="flex flex-row justify-between items-end">
          <Input
            {...register("image")}
            type="file"
            accept="image/*"
            error={errors.image?.message}
          />
          <button
            disabled={isSubmitting}
            className="flex w-fit h-fit justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
          >
            {isSubmitting ? "Posting..." : "Post"}
          </button>
        </div>
      </form>
    </div>
  );
}

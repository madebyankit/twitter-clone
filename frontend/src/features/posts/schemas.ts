import { z } from "zod";

export const MAX_TWEET_LENGTH = 280;
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

export const NewPostSchema = z.object({
  tweet: z
    .string()
    .trim()
    .min(1, { error: "Write something first." })
    .max(MAX_TWEET_LENGTH, {
      error: `Posts can be at most ${MAX_TWEET_LENGTH} characters.`,
    }),
  image: z.union([
    z
      .instanceof(FileList)
      .refine((files) => files.length === 0 || files[0].size <= MAX_IMAGE_BYTES, {
        error: "Max file size is 5 MB.",
      })
      .refine(
        (files) =>
          files.length === 0 || ACCEPTED_IMAGE_TYPES.includes(files[0].type),
        { error: "Only .jpg, .jpeg, .png and .webp images are supported." },
      ),
    z.literal(""),
  ]),
});
export type NewPostValues = z.infer<typeof NewPostSchema>;

export const CommentSchema = z.object({
  text: z
    .string()
    .trim()
    .min(1, { error: "Write a comment first." })
    .max(1000, { error: "Comments can be at most 1000 characters." }),
});
export type CommentValues = z.infer<typeof CommentSchema>;

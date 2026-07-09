import React from "react";
import { z } from "zod";

export interface Input extends React.ComponentProps<"input"> {
  label?: string;
  inputClass?: string;
  error?: string;
}

export interface SearchInput {
  placeholder?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const MessageSchema = z.object({
  text: z
    .string({ error: "Please enter a valid message" })
    .min(1, { error: "Message must be at least 1 chatacter" }),
});
export type MessageType = z.infer<typeof MessageSchema>;

export const CommentSchema = z.object({
  text: z
    .string({ error: "Please enter a valid comment" })
    .min(1, { error: "Comment must be at least 1 chatacter" }),
});
export type CommentType = z.infer<typeof CommentSchema>;

//--------------NEW POST ------------------
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

export const NewPostSchema = z.object({
  tweet: z
    .string({ error: "Please enter a valid tweet" })
    .max(255, { error: "Tweet can be max 255 characters" })
    .min(12, { error: "Tweet must be at least 12 chatacter" }),
  image: z.union([
    z
      .instanceof(FileList)
      .refine((files) => files.length === 0 || files[0].size <= MAX_FILE_SIZE, {
        message: "Max file size is 5MB.",
      })
      .refine(
        (files) =>
          files.length === 0 || ACCEPTED_IMAGE_TYPES.includes(files[0].type),
        {
          message: "Only .jpg, .jpeg, .png and .webp formats are supported.",
        },
      ),

    z.literal(""),
  ]),
});
export type NewPostType = z.infer<typeof NewPostSchema>;

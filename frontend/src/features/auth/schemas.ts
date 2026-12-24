import { z } from "zod";

export const LoginFormSchema = z.object({
  username: z
    .string({ error: "Please enter a valid username" })
    .min(1, { error: "Please enter a valid username" }),
  password: z.string().min(1, { error: "Please enter your password" }),
});

export type LoginFormType = z.infer<typeof LoginFormSchema>;

// Must match the backend's RegisterRequest: usernames are used in profile URLs.
export const SignUpFormSchema = z.object({
  username: z.string().regex(/^[A-Za-z0-9_]{1,30}$/, {
    error: "Use 1-30 letters, numbers or underscores",
  }),
  name: z
    .string({ error: "Please enter a valid name" })
    .min(1, { error: "Please enter a valid name" })
    .max(120, { error: "Name can be at most 120 characters" }),
  email: z
    .email({ error: "Please enter a valid email address" })
    .min(1, { error: "Please enter an email address" }),
  password: z
    .string()
    .min(8, { error: "Password must be at least 8 characters" })
    .max(128, { error: "Password can be at most 128 characters" }),
});

export type SignUpFormType = z.infer<typeof SignUpFormSchema>;

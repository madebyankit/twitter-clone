import { z } from "zod";

export const LoginFormSchema = z.object({
  username: z
    .string({ error: "Please enter a valid username" })
    .min(1, { error: "Please enter a valid username" }),
  password: z
    .string()
    .min(6, { error: "Password must be at least 6 characters" }),
});

export type LoginFormType = z.infer<typeof LoginFormSchema>;

export const SignUpFormSchema = z.object({
  username: z
    .string({ error: "Please enter a valid username" })
    .min(1, { error: "Please enter a valid username" }),
  name: z
    .string({ error: "Please enter a valid name" })
    .min(1, { error: "Please enter a valid name" }),
  email: z
    .email({ error: "Please enter a valid email address" })
    .min(1, { error: "Please enter an email address" }),
  password: z
    .string()
    .min(6, { error: "Password must be at least 6 characters" }),
});

export type SignUpFormType = z.infer<typeof SignUpFormSchema>;

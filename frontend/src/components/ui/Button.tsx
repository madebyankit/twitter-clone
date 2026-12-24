import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const VARIANTS = {
  primary:
    "rounded-md bg-brand-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-brand-400 focus-visible:outline-brand-500",
  outline:
    "rounded-full border border-zinc-500 px-4 py-1.5 text-sm font-medium text-zinc-100 hover:bg-white/10 focus-visible:outline-zinc-300",
  danger:
    "rounded-md bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-400 focus-visible:outline-red-500",
};

interface ButtonProps extends ComponentProps<"button"> {
  variant?: keyof typeof VARIANTS;
}

export default function Button({
  variant = "primary",
  type = "button",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex shrink-0 items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60",
        VARIANTS[variant],
        className,
      )}
      {...props}
    />
  );
}

/**
 * Joins truthy class names with spaces, so conditional Tailwind classes read cleanly:
 *   cn("base", isActive && "active", error ? "text-red-500" : null)
 * A one-liner, so no clsx dependency.
 */
export type ClassValue = string | number | null | undefined | false;

export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}

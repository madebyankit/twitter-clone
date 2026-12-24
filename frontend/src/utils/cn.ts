/**
 * utils/cn.ts — tiny className combiner.
 *
 * Joins truthy strings with spaces, so callers can pass conditional classes
 * without writing template literals everywhere.
 *
 * Used all over components/ui/ and components/sections/ to combine base
 * Tailwind classes with conditional state classes.
 *
 * Usage:
 *   cn("base", isActive && "active", error ? "text-red-500" : null)
 *   //          ^^^^^^^^^^^^^^^^^^^  drop this if false
 *
 * Why not `clsx`? It's a one-liner — no need to pull in a dependency.
 *
 * `clsx` is a popular library that does the same thing.
 * This project uses a custom helper instead because the logic is very small.
 */
export type ClassValue = string | number | null | undefined | false;
// : string means this function returns a string.
// It is a TypeScript return type, not a variable type.
export function cn(...classes: ClassValue[]): string {
	return classes.filter(Boolean).join(" ");
}
// filter(Boolean) removes falsy values like:
// false, null, undefined, ""
//
// Example:
// ["base", false, "active"]
// becomes:
// ["base", "active"]
//
// join(" ") combines the array into one string:
// ["base", "active"] -> "base active"

// Why use `type` instead of `interface` here?
//
// `type` works well for unions like:
// string | number | null
//
// `interface` is usually better for object shapes.
//
// Example:
// interface ButtonProps {
//   label: string;
//   disabled?: boolean;
// }

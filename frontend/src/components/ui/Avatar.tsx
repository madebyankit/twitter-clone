import { cn } from "@/lib/cn";

interface AvatarProps {
  name: string;
  src?: string | null;
  className?: string;
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join("");
}

/**
 * A round profile picture, or the person's initials when there is no picture.
 * Decorative (hidden from screen readers): the person's name is always shown next to it.
 */
export default function Avatar({ name, src, className = "size-10" }: AvatarProps) {
  const shape = cn("shrink-0 rounded-full object-cover", className);
  if (src) {
    return <img src={src} alt="" className={shape} />;
  }
  return (
    <span
      aria-hidden="true"
      className={cn(shape, "flex items-center justify-center bg-gray-700 text-xs font-semibold text-gray-200")}
    >
      {initials(name)}
    </span>
  );
}

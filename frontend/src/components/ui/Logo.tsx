import { APP_NAME } from "@/lib/config";
import { cn } from "@/lib/cn";

/** The app's mark (concentric "echo" rings) with its name beside it. */
export default function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-white", className)}>
      <svg aria-hidden="true" viewBox="0 0 32 32" className="size-8 shrink-0">
        <circle cx="16" cy="16" r="3.5" fill="#818cf8" />
        <circle cx="16" cy="16" r="8" fill="none" stroke="#818cf8" strokeWidth="2.5" />
        <circle cx="16" cy="16" r="12.5" fill="none" stroke="#818cf8" strokeWidth="2.5" strokeOpacity="0.45" />
      </svg>
      <span className="text-xl font-bold tracking-tight">{APP_NAME}</span>
    </span>
  );
}

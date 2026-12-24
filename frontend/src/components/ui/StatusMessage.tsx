import Button from "@/components/ui/Button";
import { cn } from "@/lib/cn";

interface StatusMessageProps {
  tone: "loading" | "empty" | "error";
  message: string;
  onRetry?: () => void;
  className?: string;
}

/** The loading, empty and error states every data screen shows. */
export default function StatusMessage({
  tone,
  message,
  onRetry,
  className,
}: StatusMessageProps) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "flex flex-col items-center justify-center gap-3 p-8 text-center text-sm",
        tone === "error" ? "text-red-400" : "text-gray-400",
        className,
      )}
    >
      {tone === "loading" && (
        <span
          aria-hidden="true"
          className="size-5 animate-spin rounded-full border-2 border-gray-600 border-t-gray-300"
        />
      )}
      <p>{message}</p>
      {onRetry && (
        <Button variant="outline" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}

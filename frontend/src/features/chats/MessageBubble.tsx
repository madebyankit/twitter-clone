import type { ChatParticipant, MessageRead } from "@/api-client";
import Avatar from "@/components/ui/Avatar";
import { cn } from "@/lib/cn";

interface MessageBubbleProps {
  message: MessageRead;
  sender: ChatParticipant;
  isMine: boolean;
}

export default function MessageBubble({ message, sender, isMine }: MessageBubbleProps) {
  return (
    <li className={cn("mb-4 flex items-end gap-2", isMine ? "flex-row-reverse" : "flex-row")}>
      <Avatar name={sender.name} src={sender.profile_img_url} className="size-8" />
      <div
        className={cn(
          "flex max-w-96 flex-col gap-0.5 rounded-2xl px-4 py-2.5",
          isMine
            ? "items-end rounded-br-md bg-gradient-to-br from-brand-500 to-brand-600 text-white"
            : "rounded-bl-md bg-zinc-800 text-zinc-100",
        )}
      >
        <p className="whitespace-pre-wrap break-words">{message.text}</p>
        <time
          dateTime={message.created_at}
          className={cn("text-[11px]", isMine ? "text-brand-100/80" : "text-zinc-400")}
        >
          {new Date(message.created_at).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}
        </time>
      </div>
    </li>
  );
}

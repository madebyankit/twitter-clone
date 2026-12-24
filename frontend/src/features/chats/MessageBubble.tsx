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
          "flex max-w-96 flex-col rounded-lg p-3",
          isMine ? "items-end bg-indigo-500 text-white" : "bg-white text-black",
        )}
      >
        <p className="whitespace-pre-wrap break-words">{message.text}</p>
        <time
          dateTime={message.created_at}
          className={cn("text-xs", isMine ? "text-gray-100" : "text-gray-500")}
        >
          {new Date(message.created_at).toLocaleTimeString()}
        </time>
      </div>
    </li>
  );
}

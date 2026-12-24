import type { ChatRead } from "@/api-client";
import { cn } from "@/lib/cn";
import ChatPreview from "@/features/chats/ChatPreview";
import { getChatParticipants } from "@/features/chats/participants";

interface ChatListProps {
  chats: ChatRead[];
  currentUserId: number | undefined;
  selectedChatId: number | null;
  onSelect: (chatId: number) => void;
}

export default function ChatList({
  chats,
  currentUserId,
  selectedChatId,
  onSelect,
}: ChatListProps) {
  return (
    <ul className="min-h-0 flex-1 overflow-y-auto no-scrollbar">
      {chats.map((chat) => {
        const { other } = getChatParticipants(chat, currentUserId);
        return (
          <li key={chat.id}>
            <button
              type="button"
              onClick={() => onSelect(chat.id)}
              aria-current={chat.id === selectedChatId ? "true" : undefined}
              className={cn(
                "block w-full border-r-2 text-left transition-colors hover:bg-white/[0.03]",
                chat.id === selectedChatId ? "border-brand-500 bg-white/[0.05]" : "border-transparent",
              )}
            >
              <ChatPreview
                name={other.name}
                profileImgUrl={other.profile_img_url}
                unreadCount={chat.unread_count}
                lastMessage={chat.history.at(-1)}
              />
            </button>
          </li>
        );
      })}
    </ul>
  );
}

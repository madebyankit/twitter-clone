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
          <li key={chat.id} className="border-b border-gray-600">
            <button
              type="button"
              onClick={() => onSelect(chat.id)}
              aria-current={chat.id === selectedChatId ? "true" : undefined}
              className={cn(
                "block w-full text-left hover:bg-white/5",
                chat.id === selectedChatId && "bg-white/10",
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

import type { chatListProps } from "@/types/Chat";
import ChatPreview from "@/components/sections/ChatPreview";
import { getChatParticipants } from "@/utils/user";

export default function Chats({ chatList, onClick }: chatListProps) {
  return (
    <div className="flex flex-col flex-1 h-full min-w-xl overflow-y-scroll no-scrollbar">
      {chatList.map((chat) => {
        const { chatUser } = getChatParticipants(chat);
        return (
          <div
            key={chat.id}
            className="h-fit max-w-xl border-b border-gray-600"
            onClick={() => onClick(chat)}
          >
            <ChatPreview
              name={chatUser.name}
              profile_img_url={chatUser.profile_img_url}
              unread_count={chat.unread_count}
              text={chat.history[chat.history.length - 1].text}
              created_at={chat.history[chat.history.length - 1].created_at}
            />
          </div>
        );
      })}
    </div>
  );
}

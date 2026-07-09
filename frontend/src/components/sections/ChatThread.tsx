import type { Message, User } from "@/types/Chat";
import { cn } from "@/utils/cn";

export default function ChatThread({
  msg,
  logUser,
  chatUser,
}: {
  msg: Message;
  logUser: User;
  chatUser: User;
}) {
  return (
    <div
      className={cn(
        "flex mb-4 cursor-pointer",
        msg.sender_id === logUser.id ? "justify-end" : "justify-start",
      )}
      onClick={() => console.log(msg, logUser, chatUser)}
    >
      <div
        className={cn(
          "w-9 h-9 rounded-full flex items-center justify-center",
          msg.sender_id === logUser.id ? "ml-2 order-2" : "mr-2",
        )}
      >
        <img
          src={
            msg.sender_id === logUser.id
              ? logUser.profile_img_url
              : chatUser.profile_img_url
          }
          alt="User Avatar"
          className="w-8 h-8 rounded-full"
        />
      </div>
      <div
        className={cn(
          "flex flex-col max-w-96 rounded-lg p-3",
          msg.sender_id === logUser.id
            ? "bg-indigo-500 text-white items-end"
            : "bg-white text-black",
        )}
      >
        {msg.text}
        <span
          className={cn(
            "text-xs",
            msg.sender_id === logUser.id
              ? "text-gray-100 mr-1"
              : "text-gray-500",
          )}
        >
          {new Date(msg.created_at).toLocaleTimeString()}
        </span>
      </div>
    </div>
  );
}

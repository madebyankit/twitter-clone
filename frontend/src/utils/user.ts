import type { Chat } from "@/types/Chat";

export function getChatParticipants(chat: Chat) {
  const logUser =
    chat.participants[0].id.toString() === localStorage.getItem("userId")
      ? chat.participants[0]
      : chat.participants[1];
  const chatUser =
    chat.participants[0].id.toString() !== localStorage.getItem("userId")
      ? chat.participants[0]
      : chat.participants[1];
  return { logUser, chatUser };
}

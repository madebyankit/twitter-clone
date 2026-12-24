import type { ChatParticipant, ChatRead } from "@/api-client";

/** Split a chat's two participants into the current user ("me") and the other person. */
export function getChatParticipants(
  chat: ChatRead,
  currentUserId: number | undefined,
): { me: ChatParticipant; other: ChatParticipant } {
  const [first, second] = chat.participants;
  return first.id === currentUserId
    ? { me: first, other: second }
    : { me: second, other: first };
}

import { apiFetch } from "@/api/client";
import type { Chat, Message } from "@/types/Chat";

export function fetchChats(): Promise<Chat[]> {
  return apiFetch<Chat[]>(`/chats`);
}
export async function sendMessage(
  chat_id: number,
  text: string,
): Promise<Message> {
  return apiFetch<Message>(`/chats/${chat_id}/messages`, {
    method: "POST",
    body: JSON.stringify({ text }),
  });
}

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { getChatsOptions } from "@/api-client/@tanstack/react-query.gen";
import PageHeader from "@/components/ui/PageHeader";
import SearchBar from "@/components/ui/SearchBar";
import StatusMessage from "@/components/ui/StatusMessage";
import { useQueryParam } from "@/hooks/useQueryParam";
import { getErrorMessage } from "@/lib/api";
import { getSessionUser } from "@/lib/auth";
import ChatList from "@/features/chats/ChatList";
import Conversation from "@/features/chats/Conversation";
import { getChatParticipants } from "@/features/chats/participants";

export default function Messages() {
  const [search, setSearch] = useState("");
  // The open chat lives in the URL (?chat=3), so refresh and Back keep it open.
  const [chatParam, setChatParam] = useQueryParam("chat");
  const selectedChatId = Number.parseInt(chatParam, 10) || null;
  const currentUserId = getSessionUser()?.id;
  const chats = useQuery(getChatsOptions());

  const filteredChats = (chats.data ?? []).filter((chat) =>
    getChatParticipants(chat, currentUserId)
      .other.name.toLowerCase()
      .startsWith(search.trim().toLowerCase()),
  );
  const selectedChat = chats.data?.find((chat) => chat.id === selectedChatId);

  return (
    <div className="flex h-full flex-row">
      <section aria-label="Chats" className="flex h-full w-xl flex-col border-r border-gray-600">
        <PageHeader title="Messages" />
        <SearchBar
          label="Search chats"
          placeholder="Search Messages"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        {chats.isPending ? (
          <StatusMessage tone="loading" message="Loading chats..." />
        ) : chats.isError ? (
          <StatusMessage
            tone="error"
            message={`Unable to load chats: ${getErrorMessage(chats.error)}`}
            onRetry={() => chats.refetch()}
          />
        ) : filteredChats.length === 0 ? (
          <StatusMessage tone="empty" message={search ? "No chats match your search." : "No chats yet."} />
        ) : (
          <ChatList
            chats={filteredChats}
            currentUserId={currentUserId}
            selectedChatId={selectedChatId}
            onSelect={(chatId) => setChatParam(String(chatId))}
          />
        )}
      </section>
      {selectedChat && <Conversation chat={selectedChat} currentUserId={currentUserId} />}
    </div>
  );
}

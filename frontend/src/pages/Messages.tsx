import { useEffect, useState } from "react";
import type { Chat } from "@/types/Chat";
import SearchBar from "@/components/ui/SearchBar";
import Chats from "@/components/layout/Chats";
import Conversation from "@/components/layout/Conversation";
import { useFetch } from "@/hooks/useFetch";
import { fetchChats } from "@/api/chats";

export default function Messages() {
  const [searchInput, setSearchInput] = useState("");
  const [filteredChat, setFilteredChat] = useState<Chat[]>([]);

  const [selectedChat, setSelectedChat] = useState<Chat | null>();

  const { data, loading, error } = useFetch(fetchChats, []);

  useEffect(() => {
    let FILTERED_CHAT: Chat[] = [];
    data
      ? (FILTERED_CHAT = data.filter((chat) => {
          return chat.participants[1].name
            .toLowerCase()
            .startsWith(searchInput.toLowerCase());
        }))
      : [];
    setFilteredChat(FILTERED_CHAT);
  }, [searchInput, data]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    setSearchInput(event.target.value);
  };

  function handleChatClick(chat: Chat) {
    setSelectedChat(chat);
  }

  return (
    <div className="h-screen w-fit flex flex-row">
      <section className="h-screen max-w-xl border-r border-gray-600">
        <SearchBar placeholder="Search Messages" onChange={handleChange} />
        {loading && <p>Loading Chats</p>}
        {error && <p>Unable to load chats: {error.message}</p>}
        {!searchInput && data ? (
          <Chats chatList={data} onClick={handleChatClick} />
        ) : filteredChat.length > 0 ? (
          <Chats chatList={filteredChat} onClick={handleChatClick} />
        ) : (
          <div className="h-screen w-full flex items-center justify-center">
            Sorry no chat available
          </div>
        )}
      </section>

      {selectedChat && <Conversation chat={selectedChat} />}
    </div>
  );
}

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ChatRead } from "@/api-client";
import ChatList from "@/features/chats/ChatList";

const ann = { id: 1, name: "Ann Lee", username: "ann" };
const bob = { id: 2, name: "Bob Ray", username: "bob" };

describe("ChatList", () => {
  it("shows a chat with no messages instead of crashing", () => {
    const empty: ChatRead = { id: 5, participants: [ann, bob], unread_count: 0, history: [] };

    render(<ChatList chats={[empty]} currentUserId={1} selectedChatId={null} onSelect={() => {}} />);

    expect(screen.getByText("Bob Ray")).toBeInTheDocument();
    expect(screen.getByText("No messages yet")).toBeInTheDocument();
  });

  it("shows the last message and unread count, and reports clicks", async () => {
    const onSelect = vi.fn();
    const chat: ChatRead = {
      id: 9,
      participants: [bob, ann],
      unread_count: 2,
      history: [
        { id: 1, text: "first", sender_id: 2, is_read: false, created_at: "2026-01-01T10:00:00Z" },
        { id: 2, text: "latest", sender_id: 2, is_read: false, created_at: "2026-01-01T10:01:00Z" },
      ],
    };

    render(<ChatList chats={[chat]} currentUserId={1} selectedChatId={null} onSelect={onSelect} />);
    await userEvent.click(screen.getByRole("button", { name: /Bob Ray/ }));

    expect(screen.getByText("latest")).toBeInTheDocument();
    expect(screen.getByLabelText("2 unread")).toBeInTheDocument();
    expect(onSelect).toHaveBeenCalledWith(9);
  });
});

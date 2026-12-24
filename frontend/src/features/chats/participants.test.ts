import type { ChatRead } from "@/api-client";
import { getChatParticipants } from "@/features/chats/participants";

const ann = { id: 1, name: "Ann", username: "ann" };
const bob = { id: 2, name: "Bob", username: "bob" };
const chat = (participants: ChatRead["participants"]): ChatRead => ({
  id: 10,
  participants,
  unread_count: 0,
  history: [],
});

describe("getChatParticipants", () => {
  it("returns the other person whichever position the current user is in", () => {
    expect(getChatParticipants(chat([ann, bob]), 1)).toEqual({ me: ann, other: bob });
    expect(getChatParticipants(chat([bob, ann]), 1)).toEqual({ me: ann, other: bob });
  });
});

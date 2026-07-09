import Input from "@/components/ui/Input";
import type { Chat } from "@/types/Chat";
import ChatHeader from "@/components/sections/ChatHeader";
import ChatThread from "@/components/sections/ChatThread";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import { MessageSchema, type MessageType } from "@/types/Input";
import { sendMessage } from "@/api/chats";
import { getChatParticipants } from "@/utils/user";
import { useEffect } from "react";

export default function Conversation({ chat }: { chat: Chat }) {
  const { logUser, chatUser } = getChatParticipants(chat);

  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm<MessageType>({
    resolver: zodResolver(MessageSchema),
    defaultValues: {
      text: "",
    },
  });

  const onSubmit: SubmitHandler<MessageType> = async (data) => {
    try {
      const res = await sendMessage(chat.id, data.text);
      window.location.reload();
    } catch (error) {
      console.log("Send message Failed: ", error);
      setError("text", {
        type: "manual",
        message: "Could not send message",
      });
    }
  };

  useEffect(() => {
    if (isSubmitSuccessful) {
      reset();
    }
  }, [isSubmitSuccessful, reset]);

  return (
    <section className="h-screen flex flex-col min-w-xl">
      <ChatHeader senderName={chatUser.name} />

      {/* Chat Window */}
      <div className="flex flex-col justify-end h-screen overflow-scroll scrollbar-none p-4 gap-1">
        {chat.history.map((msg) => (
          <ChatThread
            key={msg.id}
            msg={msg}
            logUser={logUser}
            chatUser={chatUser}
          />
        ))}
      </div>

      {/* Chat Input */}
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="h-fit px-4 py-6 border-t border-gray-600">
          <Input
            {...register("text")}
            type="text"
            placeholder="Type something..."
            error={errors.text?.message}
          />
        </div>
      </form>
    </section>
  );
}

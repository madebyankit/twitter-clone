import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import type { ChatRead } from "@/api-client";
import {
  markChatReadMutation,
  sendMessageMutation,
} from "@/api-client/@tanstack/react-query.gen";
import Avatar from "@/components/ui/Avatar";
import Input from "@/components/ui/Input";
import { getErrorMessage } from "@/lib/api";
import { invalidateOperations } from "@/lib/query-client";
import MessageBubble from "@/features/chats/MessageBubble";
import { getChatParticipants } from "@/features/chats/participants";

const MessageSchema = z.object({
  text: z
    .string()
    .trim()
    .min(1, { error: "Write a message first." })
    .max(2000, { error: "Messages can be at most 2000 characters." }),
});
type MessageValues = z.infer<typeof MessageSchema>;

interface ConversationProps {
  chat: ChatRead;
  currentUserId: number | undefined;
}

export default function Conversation({ chat, currentUserId }: ConversationProps) {
  const { me, other } = getChatParticipants(chat, currentUserId);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<MessageValues>({
    resolver: zodResolver(MessageSchema),
    defaultValues: { text: "" },
  });
  const send = useMutation({
    ...sendMessageMutation(),
    onSuccess: () => {
      reset();
      return invalidateOperations("getChats");
    },
  });
  const { mutate: markRead, isError: markReadFailed } = useMutation({
    ...markChatReadMutation(),
    onSuccess: () => invalidateOperations("getChats"),
  });

  // Opening a chat with unread messages marks them read.
  useEffect(() => {
    if (chat.unread_count > 0) {
      markRead({ path: { chat_id: chat.id } });
    }
  }, [chat.id, chat.unread_count, markRead]);

  return (
    <section aria-label={`Conversation with ${other.name}`} className="flex h-full w-xl flex-col">
      <header className="flex h-14 shrink-0 items-center gap-3 border-b border-gray-600 px-4">
        <Avatar name={other.name} src={other.profile_img_url} className="size-8" />
        <h2 className="truncate text-lg font-bold">{other.name}</h2>
      </header>
      {markReadFailed && (
        <p role="alert" className="bg-red-950 px-4 py-2 text-sm text-red-300">
          Could not mark this chat as read.
        </p>
      )}
      {/* mt-auto (not justify-end) keeps short chats at the bottom while long ones can still scroll up. */}
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-4 no-scrollbar">
        <ol className="mt-auto">
        {chat.history.map((message) => {
          const isMine = message.sender_id === me.id;
          return (
            <MessageBubble
              key={message.id}
              message={message}
              sender={isMine ? me : other}
              isMine={isMine}
            />
          );
        })}
        </ol>
      </div>
      <form
        onSubmit={handleSubmit((values) =>
          send.mutate({ path: { chat_id: chat.id }, body: { text: values.text } }),
        )}
        className="border-t border-gray-600 px-4 py-6"
      >
        <Input
          {...register("text")}
          type="text"
          aria-label={`Message ${other.name}`}
          placeholder="Type something..."
          disabled={send.isPending}
          error={
            errors.text?.message ??
            (send.isError ? getErrorMessage(send.error) : undefined)
          }
        />
      </form>
    </section>
  );
}

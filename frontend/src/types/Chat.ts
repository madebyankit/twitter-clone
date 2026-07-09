export type User = {
  id: number;
  name: string;
  username: string;
  profile_img_url: string;
};

export type Message = {
  id: number;
  text: string;
  sender_id: number;
  is_read: boolean;
  created_at: string;
};

export type ChatPreview = {
  name: string;
  profile_img_url: string;
  unread_count: number;
  text: string;
  created_at: string;
};

export type Chat = {
  id: number;
  participants: User[];
  unread_count: number;
  history: Message[];
};

export interface chatListProps {
  chatList: Chat[];
  onClick: (chat: Chat) => void;
  //shorthand version, directly in function in components/layout/ChatList.tsx
  //ChatList({ chatList }: { chatList: Chat[] })
}

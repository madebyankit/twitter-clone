export interface NotificationHeader {
  id: number;
  name: string;
  username: string;
  profile_img_url: string | null;
  time: string;
  is_read: boolean;
}

export interface NotificationContent {
  text: string;
  img: string | null;
}

export interface Notification {
  header: NotificationHeader;
  content: NotificationContent;
}

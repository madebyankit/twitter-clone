export interface PostHeader {
  id: number;
  name: string;
  username: string;
  profile_img_url: string | null;
  created_at: string;
}

export interface PostContent {
  tweet: string;
  post_img_url: string | null;
}

export interface PostMetric {
  like_count: number;
  comment_count: number;
  retweet_count: number;
}

export interface Comment {
  id: number;
  text: string;
  posted_by: string;
  user_id: number;
  profile_img_url: string;
}

export interface Post {
  header: PostHeader;
  content: PostContent;
  metric: PostMetric;
  comment: Comment[];
}

export type PostClickHandler = (postId: number, comments: Comment[]) => void;

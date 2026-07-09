export interface SearchResult {
  id: number;
  name: string;
  username: string;
  profile_img_url: string | null;
  follower_count: number;
}

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  password: string;
  profile_img_url: string | null;
  bio: string;
  followers_count: number;
  following_count: number;
  post_count: number;
}

export interface UserProfile {
  base_data: User;
  posts: number[] | null;
  followers: number[] | null;
  following: number[] | null;
}

export interface FollowCheck {
  follower: boolean;
  following: boolean;
}

export interface FollowUnFollow {
  status: string;
}

import { apiFetch } from "@/api/client";
import type { Comment, Post } from "@/types/Post";

export function fetchPostsByIDs(ids: number[] | null): Promise<Post[]> {
  return apiFetch<Post[]>("/posts/ids", {
    method: "POST",
    body: JSON.stringify({ ids }),
  });
}

export async function createPost(data: FormData): Promise<Post> {
  return apiFetch<Post>(`/posts`, {
    method: "POST",
    body: data,
    // in client we want content header to be set automatically by browser
    // so we ignore json type header if body contains form data
  });
}

export async function createComment(
  post_id: number,
  text: string,
): Promise<Comment> {
  return apiFetch<Comment>(`/posts/comments`, {
    method: "POST",
    body: JSON.stringify({ post_id, text }),
  });
}

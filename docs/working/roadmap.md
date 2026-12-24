# Roadmap

Technical plans for the larger items. The full prioritised feature list (onboarding, settings, account deletion, safety and more) is in [`docs/product/feature-guide.md`](../product/feature-guide.md). Everything must keep running locally with `docker compose up`.

## Basic Twitter features still missing

- **Likes:** the `likes` table and counts exist; add like/unlike endpoints and a like button (see `docs/guides/adding-a-feature.md`).
- **Home feed of people you follow**, alongside "everyone".
- **Real notifications** (follows, likes, comments, messages). The Notifications page currently shows demo data (`features/notifications/demoNotifications.ts`).
- **Edit profile** (name, bio, avatar upload through the existing storage client) and **delete post**.
- **Start a new chat** from a profile (chats can only be created by the seed today).

## Pagination (infinite scroll)

- `GET /posts` returns every post, and each post embeds all of its comments. Switch to cursor pagination: `?before=<created_at,id>&limit=20` returning `{ items, next_cursor }`. A cursor stays stable while new posts arrive, unlike page numbers.
- Load comments separately: `GET /posts/{id}/comments`.
- Followers and following: `GET /user/{username}/followers?cursor=`, replacing id lists in the profile response (long `?ids=` URLs do not scale).
- Frontend: `useInfiniteQuery` plus an IntersectionObserver sentinel at the bottom of the list.

## Caching

- Client: TanStack Query already caches every read (30 s stale time) and refetches only what a mutation invalidates.
- Server: add Redis to docker-compose only when a measured hot path needs it (for example follower counts or the first feed page). Invalidate on write and keep time-to-live values short.

## WebSockets (live updates)

- FastAPI WebSocket endpoint `/ws`, authenticated with the JWT. The server pushes events such as `message.created`, `post.created` and `notification.created`.
- Client: one socket per session. On an event, call `invalidateOperations(...)` or patch the query cache.
- With more than one backend process, fan events out through Redis pub/sub.

# Feature guide: what to build next

A prioritised backlog for Echo. Every item has to keep the project's rule: **it runs locally with `docker compose up`**. Anything that would need an outside service gets a local stand-in in Docker Compose, the way Cloudinary falls back to local disk.

Effort: **S** = about a day, **M** = a few days, **L** = a week or more. "BE" is backend, "FE" is frontend.

---

## Tier 1: complete the core social loop

These are what make it feel like a real Twitter-style app.

| Feature | What it involves | Effort |
|---|---|---|
| **Likes** | BE: `POST`/`DELETE /posts/{id}/like` (the table exists); `liked_by_me` on `PostRead`. FE: heart button with an optimistic update. Worked example in `docs/guides/adding-a-feature.md`. | S |
| **Following feed** | BE: `GET /posts?feed=following` (posts by people you follow, plus your own). FE: "For you / Following" tabs on Home. | S |
| **Edit profile** | BE: `PATCH /user/me` (name, bio) and `POST /user/me/avatar` (reuses `clients/storage`). FE: an "Edit profile" dialog on your own profile, with avatar crop and preview. | M |
| **Delete a post** | BE: `DELETE /posts/{id}` (author only), cascading comments and likes; remove the image from storage. FE: a "…" menu on your own posts, with a confirm dialog. | S |
| **Start a chat** | BE: `POST /chats` with `user_id`, returning the existing chat if there is one. A unique pair constraint (smallest id first) and a migration. FE: a "Message" button on profiles. | S |
| **Replies as threads** | Comments become posts with `reply_to_id`, so replies can be liked and replied to. A migration moves the existing comments over. FE: a post detail page at `/post/:id`. | L |
| **Reposts and quotes** | BE: a `reposts` table, or `repost_of_id` on posts. `retweet_count` becomes real. FE: a repost button and quote composer. | M |

## Tier 2: accounts and onboarding

| Feature | What it involves | Effort |
|---|---|---|
| **Onboarding flow** | After sign-up, a 3-step wizard: (1) avatar and bio, (2) pick a few interests (optional), (3) follow suggested accounts (reuses `UserRow` and `FollowButton`). BE: an `onboarded_at` column; `ProtectedRoute` sends users who haven't onboarded to `/welcome`. | M |
| **Log in right after sign-up** | `POST /auth/new` also returns a token, so new users land in onboarding without logging in again. | S |
| **Account settings page** | `/settings` with tabs: Account (email, username), Password, Privacy, Danger zone. | M |
| **Change password** | `POST /user/me/password` (current and new password). Optionally invalidates other sessions by putting a `token_version` claim in the JWT. | S |
| **Delete account** | `DELETE /user/me` with password confirmation. Decide between a hard delete (cascade posts, comments, likes, follows, chats, plus stored images) and a soft delete (anonymise, keep the conversation others had with them). FE: a danger-zone confirm where you type your username. Add a test that no rows remain. | M |
| **Email verification and password reset** | Signed, expiring tokens; emails sent through SMTP. **Local:** add [Mailpit](https://mailpit.axllent.org/) to docker-compose and open http://localhost:8025 to see the emails. | M |
| **Sessions that survive restarts** | Short-lived access token plus a refresh token in an httpOnly cookie, instead of localStorage, so XSS can't read it. | M |
| **Sign in with Google or GitHub** | OAuth via Authlib. Optional locally; document the dev app setup. | M |

## Tier 3: discovery and engagement

| Feature | What it involves | Effort |
|---|---|---|
| **Real notifications** | BE: a `notifications` table (type, actor, target, read_at), written when someone follows, likes, comments, mentions you or messages you. `GET /notifications` and `POST /notifications/read`. FE: replace `demoNotifications.ts`, plus an unread badge in the sidebar. | M |
| **Mentions** | Parse `@username` when posting; link it in the post text; notify the person mentioned. | S |
| **Hashtags and trending** | Parse `#tags` into a `post_tags` table; `GET /tags/trending` (last 24 h counts); a tag page at `/tag/:name`. | M |
| **Search posts** | Postgres full-text search (`tsvector` with a GIN index): no extra service needed. A "People / Posts" toggle on Explore. | M |
| **Bookmarks** | A `bookmarks` table and a "Saved" page. | S |
| **Who to follow, ranked** | Replace the "everyone" list with friends of friends, ordered by mutual follows. | S |
| **Multiple images, GIFs, alt text** | Up to 4 images per post (a `post_media` table), alt text for accessibility, and lightbox viewing. | M |

## Tier 4: safety and trust

| Feature | What it involves | Effort |
|---|---|---|
| **Block and mute** | Blocked users can't see or contact you; muted users are hidden from your feed. Every feed, search and chat query needs filtering, so add tests for each. | M |
| **Report content** | A `reports` table and a simple admin review page (an `is_admin` flag on users). | M |
| **Private accounts** | Follow requests (pending, accepted). Posts are visible only to approved followers. | L |
| **Rate limiting** | Per user and per IP limits on login, sign-up, posting and messaging (slowapi with Redis, or in-memory locally). | S |
| **Input sanitising and content rules** | A maximum number of links, and banned words (configurable). The frontend already renders text safely; keep it that way (never use `dangerouslySetInnerHTML`). | S |

## Tier 5: scale and real time

Detailed in [`docs/working/roadmap.md`](../working/roadmap.md).

| Feature | What it involves | Effort |
|---|---|---|
| **Cursor pagination and infinite scroll** | Feeds, comments, followers and search. `useInfiniteQuery` on the frontend. | M |
| **WebSockets** | Live messages, typing indicators, read receipts, new-post banners, notification badges. Redis pub/sub once there's more than one worker; add Redis to Compose. | L |
| **Server-side caching** | Redis for hot reads (counts, the first feed page), invalidated on write. Measure first. | M |
| **Background jobs** | Image resizing and thumbnails, email sending, notification fan-out (arq or RQ with Redis, as another Compose service). | M |

## Tier 6: polish and reach

| Feature | What it involves | Effort |
|---|---|---|
| **Responsive and mobile layout** | Bottom tab bar below `md`, an icon-only sidebar on `lg`, full-screen chats on phones. | M |
| **Light theme** | Theme tokens already live in `styles/index.css`; add a light palette, a toggle, and respect `prefers-color-scheme`. | S |
| **Installable app (PWA)** | A manifest and service worker (vite-plugin-pwa), offline shell, push notifications later. | S |
| **Keyboard shortcuts** | `n` new post, `/` search, `j`/`k` move between posts. | S |
| **End-to-end tests** | Playwright tests for sign up → onboarding → post → follow → message, run in CI against Docker Compose. | M |
| **Observability** | Prometheus metrics endpoint and Grafana in Compose (local), plus Sentry-compatible error reporting (GlitchTip runs locally). | M |

---

## Suggested order

1. Likes → Following feed → Delete post → Start a chat (small, and immediately visible)
2. Log in after sign-up → Onboarding → Edit profile → Settings (password, delete account)
3. Real notifications → Mentions → Hashtags
4. Pagination → WebSockets (messages first) → Mailpit with email verification and reset
5. Block, mute and report → Responsive layout → End-to-end tests

Each one follows the same loop: model and migration → service and tests → route → regenerate the client → UI → browser check (see `CLAUDE.md` → Verification rules).

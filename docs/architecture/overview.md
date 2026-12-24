# Architecture overview

```
Browser (React, :5173)
   │  generated client (src/api-client) + TanStack Query cache
   │  Authorization: Bearer <JWT>
   ▼
FastAPI (:8000)
   web.py ─ request-id logging middleware ─ AppError handler ─ /uploads static files
   routers/<feature>  →  services/<feature>  →  models  →  Postgres (:5432)
                              │
                              └→ clients/storage → Cloudinary  (if CLOUD_* keys set)
                                                 → backend/uploads/  (otherwise)
```

## Request lifecycle

1. The browser calls a generated SDK function (for example `getPosts`). `lib/api.ts` adds the base URL and the bearer token from localStorage.
2. FastAPI resolves the dependencies: `DbSession` opens a session, and `CurrentUser` decodes the JWT and loads the user, or raises `AuthenticationError` (401).
3. The route calls one service function. The service reads and writes through the session and returns a Pydantic DTO.
4. When the route returns, `DbSession` commits *before* the response is sent (`Depends(scope="function")`), so an immediate refetch sees the write. If anything raised, it rolls back.
5. An `AppError` becomes `{"code", "message", "details"}` with its HTTP status. The client's error interceptor turns that into an `ApiError` whose `.message` the UI shows.

## Auth

- `POST /auth/token` (OAuth2 password form) returns a JWT signed with `SECRET_KEY`. Its payload holds `id`, `username` and `exp`.
- The frontend stores only the token and reads the user's id and username from its payload (`lib/auth.ts`). `ProtectedRoute` redirects to `/login` when the token is missing or expired. A 401 from the API also ends the session.

## Data model

`users`, `posts` (one optional image URL), `comments`, `likes` (unique per user and post; no endpoint yet), `follows` (unique pair, no self-follow), `chats` (two users) and `messages` (`is_read`, cleared by `POST /chats/{id}/read`). The schema lives in Alembic migrations (`backend/migrations/versions/`). Timestamps are timezone-aware.

## Frontend data flow

- Every read is a TanStack Query (`staleTime` 30 s; one retry, but not for 4xx). Query keys come from the generator: `[{ _id: "getPosts", query: {...} }]`.
- Mutations call `invalidateOperations(...)` with the operation ids whose data they changed, so the affected screens refetch. There are no page reloads.
- URL state: Explore search (`?q=`) and the open chat (`?chat=`).

## Local environment

`docker-compose.yml` runs `db` (Postgres 17, named volume `pgdata`), `backend` (source bind-mounted, uvicorn `--reload`; migrates and seeds on start) and `frontend` (Vite dev server, source bind-mounted, own `node_modules` volume). `backend/.env.example` supplies defaults; an optional `backend/.env` overrides them.

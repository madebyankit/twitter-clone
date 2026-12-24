# Echo

**Echo** is a Twitter-style social media app: a full-stack clone of Twitter's core features, built with **FastAPI + PostgreSQL** and **React + TypeScript**. It runs entirely on your machine: one `docker compose up` starts the database, the API and the web app, with demo data already loaded.

## Features

- Sign up and log in (JWT auth, argon2 password hashing)
- Home feed: write posts with an optional image (JPEG, PNG or WebP, up to 5 MB)
- Comments on any post
- Profiles with posts, followers and following; follow, unfollow and remove a follower
- Search people by name or username
- One-to-one messages with unread counts that clear when you open the chat
- Notifications page (demo data for now; see the [roadmap](docs/working/roadmap.md))

## Tech stack

| | |
|---|---|
| Backend | Python 3.12, FastAPI, SQLAlchemy 2, Alembic, PostgreSQL 17, structlog |
| Frontend | React 19, TypeScript, Vite, Tailwind CSS 4, TanStack Query, React Router, react-hook-form + zod |
| API contract | OpenAPI spec exported from FastAPI, with a typed TypeScript client generated from it (@hey-api/openapi-ts) |
| Tooling | Docker Compose, uv, Ruff, import-linter, pytest + testcontainers, ESLint, Vitest + Testing Library, pre-commit, GitHub Actions |

## Quick start (Docker)

You only need [Docker Desktop](https://www.docker.com/products/docker-desktop/) (or Docker Engine with Compose v2).

```bash
git clone <this-repo-url> twitter-clone
cd twitter-clone
docker compose up --build
```

Then open **http://localhost:5173** and log in with a demo account:

| Username | Password |
|---|---|
| `alex_codes` | `alexalex` |
| `sarahkim` | `sarahsarah` |
| `priyasingh` | `priyapriya` |

Every demo user's password is their first name twice; the full list is in `backend/scripts/seed.py`. Interactive API docs are at **http://localhost:8000/docs**.

On first start the backend applies the database migrations and seeds the demo data. Data is kept in a Docker volume between restarts.

### Images: Cloudinary is optional

Without any setup, uploaded images are saved to `backend/uploads/` and served by the API. To store them on [Cloudinary](https://cloudinary.com/) instead, create `backend/.env` with your keys:

```bash
CLOUD_NAME=your-cloud-name
CLOUDINARY_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

Then restart with `docker compose up`. All three keys must be set; otherwise the app keeps using local storage.

### Useful commands

```bash
docker compose exec backend python -m scripts.seed --reset   # wipe and reload demo data
docker compose down -v                                       # stop and delete the database volume
docker compose up -d --build -V frontend                     # after changing frontend dependencies
docker compose logs -f backend                               # follow API logs
```

## Running without Docker for the apps

You still need Postgres, and the easiest way is the compose service: `docker compose up -d db`. You also need [uv](https://docs.astral.sh/uv/) and Node.js 22+.

```bash
# Backend: http://localhost:8000
cd backend
cp .env.example .env            # works as-is for local development
uv sync
uv run alembic upgrade head
uv run python -m scripts.seed
uv run uvicorn app.web:app --reload

# Frontend: http://localhost:5173 (in a second terminal)
cd frontend
npm install
npm run dev
```

No system libraries are needed: image types are checked by reading the file's signature in Python.

## Tests and checks

```bash
# Backend (Docker must be running: tests start a throwaway Postgres)
cd backend
uv run pytest
uv run ruff check . && uv run ruff format --check .
uvx --from import-linter lint-imports     # enforces the layer rules below
uv run alembic check                      # models and migrations agree

# Frontend
cd frontend
npm run lint && npm run build && npm test
```

GitHub Actions runs all of these on every pull request (`.github/workflows/ci.yml`). It also fails if the OpenAPI spec or the generated client is out of date. To install the git hooks: `uvx pre-commit install`.

## Project structure

```
backend/
  app/
    web.py              app factory: middleware, error handling, routers
    routers/<feature>/  HTTP layer: thin routes and request schemas
    services/<feature>/ business logic and response models
    clients/storage/    image storage (Cloudinary or local disk)
    models/             SQLAlchemy tables
    core/               config, database session, errors, logging, security
  migrations/           Alembic migrations
  scripts/              seed data, OpenAPI export
  tests/                API tests against a real Postgres
frontend/src/
  pages/                one component per route
  features/<feature>/   posts, chats, profile, users, notifications, auth
  components/ui/        shared UI primitives
  api-client/           generated from the backend's OpenAPI spec (do not edit)
  lib/                  API client setup, query client, session helpers
docs/                   architecture, how-to guides, roadmap
```

Backend imports only point downward (routers → services → clients → models → core). `import-linter` checks this in CI. More detail: [architecture overview](docs/architecture/overview.md), [adding a feature end to end](docs/guides/adding-a-feature.md).

## Changing the API

The frontend never calls `fetch` directly; it uses a client generated from the backend's OpenAPI spec. After changing an endpoint:

```bash
cd backend && uv run python -m scripts.export_openapi
cd ../frontend && npm run generate-api && npm run build
```

## Troubleshooting

- **Port already in use (5432, 8000 or 5173):** stop the other process, or change the left-hand port in `docker-compose.yml`.
- **Frontend says a package can't be resolved after pulling:** the container's `node_modules` volume is stale. Run `docker compose up -d --build -V frontend`.

## Roadmap

Likes, a following-only feed, onboarding, account settings and deletion, real notifications, pagination, WebSockets and more. See the prioritised [feature guide](docs/product/feature-guide.md) and the technical [roadmap](docs/working/roadmap.md).

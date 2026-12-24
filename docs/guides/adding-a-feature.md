# Adding a feature end to end

Example: let users **like** a post (`POST /posts/{post_id}/like`).

## 1. Model and migration (if the schema changes)

The `likes` table already exists. For a new table or column:

```bash
cd backend
# edit app/models/<table>.py
uv run alembic revision --autogenerate -m "add <thing>"
# read the generated file in migrations/versions/ and fix it, then:
uv run alembic upgrade head && uv run alembic check
```

## 2. Service

Put the rule in `app/services/posts/service.py`:

```python
def like_post(db: Session, user_id: int, post_id: int) -> None:
    if db.get(Post, post_id) is None:
        raise NotFoundError("Post not found.")
    if db.scalar(
        select(Like.id).where(Like.post_id == post_id, Like.user_id == user_id)
    ):
        raise ConflictError("You already like this post.")
    db.add(Like(post_id=post_id, user_id=user_id))
```

Raise errors from `app.core.errors` and never commit: the request does that.

## 3. Route

In `app/routers/posts/router.py`:

```python
@router.post(
    "/{post_id}/like",
    status_code=status.HTTP_204_NO_CONTENT,
    response_model=None,
    summary="Like a post",
)
def like_post(post_id: int, user: CurrentUser, db: DbSession) -> None:
    service.like_post(db, user.id, post_id)
```

The function name `like_post` becomes the frontend's `likePost` / `likePostMutation`.

## 4. Test

Add API tests in `backend/tests/test_posts.py`: the happy path plus each error (404, 409). Run `uv run pytest`.

## 5. Regenerate the client

```bash
cd backend && uv run python -m scripts.export_openapi
cd ../frontend && npm run generate-api
```

## 6. UI

```tsx
const like = useMutation({
  ...likePostMutation(),
  onSuccess: () => invalidateOperations("getPosts"),
});
<button type="button" onClick={() => like.mutate({ path: { post_id: post.header.id } })}>Like</button>
```

## 7. Check

`npm run lint && npm run build && npm test`, then try it in the browser with `docker compose up`.

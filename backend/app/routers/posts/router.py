"""Post endpoints: feed / posts by id, create a post (optional image), comment."""

from typing import Annotated

from fastapi import APIRouter, Depends, File, Form, Query, UploadFile

from app.clients.storage import ImageStorage, get_image_storage
from app.core.db import DbSession
from app.routers.deps import CurrentUser
from app.routers.posts.schemas import CreateCommentRequest
from app.services.posts import service
from app.services.posts.images import MAX_IMAGE_BYTES
from app.services.posts.schemas import CommentRead, PostRead

router = APIRouter(prefix="/posts", tags=["posts"])


@router.get("", response_model=list[PostRead], summary="Posts newest first: all, or only the given ids")
def get_posts(_: CurrentUser, db: DbSession, ids: Annotated[list[int] | None, Query()] = None) -> list[PostRead]:
    return service.list_posts(db, ids)


@router.post("", response_model=PostRead, summary="Create a post, optionally with an image")
async def create_post(
    user: CurrentUser,
    db: DbSession,
    storage: Annotated[ImageStorage, Depends(get_image_storage)],
    tweet: Annotated[str, Form(min_length=1, max_length=280)],
    image: Annotated[UploadFile | None, File()] = None,
) -> PostRead:
    # Read one byte past the limit: enough for the service to reject oversized files without loading more.
    data = await image.read(MAX_IMAGE_BYTES + 1) if image is not None else None
    return await service.create_post(db, storage, user, tweet, data)


@router.post("/comments", response_model=CommentRead, summary="Comment on a post")
def create_comment(user: CurrentUser, db: DbSession, req: CreateCommentRequest) -> CommentRead:
    return service.create_comment(db, user, req.post_id, req.text)

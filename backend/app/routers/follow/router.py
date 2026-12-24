"""Follow endpoints. `uid` is always the other user's id."""

from typing import Annotated

from fastapi import APIRouter, Query, status

from app.core.db import DbSession
from app.routers.deps import CurrentUser
from app.services.follow import service
from app.services.follow.schemas import FollowStatus

router = APIRouter(prefix="/follow", tags=["follow"])

UserIdQuery = Annotated[int, Query(description="The other user's id")]


@router.post("", status_code=status.HTTP_204_NO_CONTENT, response_model=None, summary="Follow a user")
def follow_user(user: CurrentUser, db: DbSession, uid: UserIdQuery) -> None:
    service.follow(db, user.id, uid)


@router.delete("/un", status_code=status.HTTP_204_NO_CONTENT, response_model=None, summary="Unfollow a user")
def unfollow_user(user: CurrentUser, db: DbSession, uid: UserIdQuery) -> None:
    service.unfollow(db, user.id, uid)


@router.delete("/rm", status_code=status.HTTP_204_NO_CONTENT, response_model=None, summary="Remove a follower")
def remove_follower(user: CurrentUser, db: DbSession, uid: UserIdQuery) -> None:
    service.remove_follower(db, user.id, uid)


@router.get("/status", response_model=FollowStatus, summary="Follow relationship with another user")
def get_follow_status(user: CurrentUser, db: DbSession, uid: UserIdQuery) -> FollowStatus:
    return service.get_status(db, user.id, uid)

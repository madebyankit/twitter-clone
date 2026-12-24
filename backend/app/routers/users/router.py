"""User endpoints: previews by id, search and profile pages."""

from typing import Annotated

from fastapi import APIRouter, Query

from app.core.db import DbSession
from app.routers.deps import CurrentUser
from app.services.users import service
from app.services.users.schemas import UserPreview, UserProfile

router = APIRouter(prefix="/user", tags=["users"])


@router.get("", response_model=list[UserPreview], summary="User previews: all users, or only the given ids")
def get_users(user: CurrentUser, db: DbSession, ids: Annotated[list[int] | None, Query()] = None) -> list[UserPreview]:
    return service.list_previews(db, user.id, ids)


@router.get("/search", response_model=list[UserPreview], summary="Search users by name or username")
def search_users(
    user: CurrentUser, db: DbSession, q: Annotated[str, Query(min_length=1, max_length=100)]
) -> list[UserPreview]:
    return service.search(db, user.id, q)


@router.get("/profile", response_model=UserProfile, summary="Profile by username")
def get_user_profile(_: CurrentUser, db: DbSession, q: Annotated[str, Query(min_length=1)]) -> UserProfile:
    return service.get_profile(db, q)

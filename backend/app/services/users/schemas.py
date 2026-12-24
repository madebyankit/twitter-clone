from datetime import datetime

from pydantic import BaseModel, ConfigDict


class UserPublic(BaseModel):
    """What anyone may see about a user."""

    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    username: str
    bio: str | None = None
    profile_img_url: str | None = None
    created_at: datetime


class UserRead(UserPublic):
    """A user's own account data, including private fields. Only return it to that user."""

    email: str


class UserPreview(BaseModel):
    id: int
    name: str
    username: str
    bio: str | None = None
    profile_img_url: str | None = None
    follower_count: int
    is_following: bool
    """The current user follows this user."""


class UserProfile(BaseModel):
    base_data: UserPublic
    posts: list[int]
    followers: list[int]
    following: list[int]

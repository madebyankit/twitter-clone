from datetime import datetime

from pydantic import BaseModel, ConfigDict


class UserRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    username: str
    email: str
    bio: str | None = None
    profile_img_url: str | None = None
    created_at: datetime


class UserPreview(BaseModel):
    id: int
    name: str
    username: str
    profile_img_url: str | None = None
    follower_count: int


class UserProfile(BaseModel):
    base_data: UserRead
    posts: list[int]
    followers: list[int]
    following: list[int]

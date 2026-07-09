from datetime import datetime

from pydantic import BaseModel, ConfigDict, EmailStr, Field


class ListUserReqBody(BaseModel):
    ids: list[int] | None = None


class User(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str
    username: str
    email: str
    bio: str | None = None
    profile_img_url: str | None = None
    created_at: datetime


class UserPreview(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str
    username: str
    profile_img_url: str | None = None
    follower_count: int


class UserProfile(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    base_data: User
    posts: list[int] | None = None
    followers: list[int] | None = None
    following: list[int] | None = None


# auth related user schema
class CreateUserReq(BaseModel):
    name: str
    username: str
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)


class Token(BaseModel):
    access_token: str
    token_type: str


class LoginRequest(BaseModel):
    email: EmailStr
    password: str

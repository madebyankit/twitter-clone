from datetime import datetime

from fastapi import UploadFile
from pydantic import BaseModel, ConfigDict


class ListPostReqBody(BaseModel):
    ids: list[int] | None = None


class PostHeader(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str
    username: str
    profile_img_url: str | None = None
    created_at: datetime


class CreatePost(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    tweet: str
    image: UploadFile | None = None


class CreateComment(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    post_id: int
    text: str


class PostContent(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    tweet: str
    post_img_url: str | None = None


class PostMetric(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    like_count: int
    comment_count: int
    retweet_count: int
    # retweet is not being implemented
    # so for now just return any random number if needed
    # purely for ui purposes for now


class Comment(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    text: str
    posted_by: str
    user_id: int
    profile_img_url: str | None = None


class PostRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    header: PostHeader
    content: PostContent
    metric: PostMetric
    comment: list[Comment]

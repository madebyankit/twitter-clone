from datetime import datetime

from pydantic import BaseModel


class PostHeader(BaseModel):
    id: int
    """The post's id (not the author's)."""
    name: str
    username: str
    profile_img_url: str | None = None
    created_at: datetime


class PostContent(BaseModel):
    tweet: str
    post_img_url: str | None = None


class PostMetric(BaseModel):
    like_count: int
    comment_count: int
    retweet_count: int
    """Retweets are not implemented yet; always 0."""


class CommentRead(BaseModel):
    id: int
    text: str
    posted_by: str
    user_id: int
    profile_img_url: str | None = None


class PostRead(BaseModel):
    header: PostHeader
    content: PostContent
    metric: PostMetric
    comment: list[CommentRead]

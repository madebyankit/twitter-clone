from pydantic import BaseModel, Field


class PostIdsRequest(BaseModel):
    ids: list[int] | None = None


class CreateCommentRequest(BaseModel):
    post_id: int
    text: str = Field(min_length=1, max_length=1000)

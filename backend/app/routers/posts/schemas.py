from pydantic import BaseModel, Field


class CreateCommentRequest(BaseModel):
    post_id: int
    text: str = Field(min_length=1, max_length=1000)

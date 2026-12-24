from datetime import datetime

from pydantic import BaseModel, ConfigDict


class ChatParticipant(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    username: str
    profile_img_url: str | None = None


class MessageRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    text: str
    sender_id: int
    is_read: bool
    created_at: datetime


class ChatRead(BaseModel):
    id: int
    participants: list[ChatParticipant]
    unread_count: int
    """Messages from the other participant that the current user has not read."""
    history: list[MessageRead]
    """Oldest first."""

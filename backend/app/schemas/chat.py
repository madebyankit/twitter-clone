from datetime import datetime

from pydantic import BaseModel, ConfigDict


class User(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str
    username: str
    profile_img_url: str | None = None


class Message(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    text: str
    sender_id: int
    is_read: bool
    created_at: datetime


class CreateMessage(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    text: str


class ChatPreview(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    name: str
    profile_img_url: str
    unread_count: int
    text: str
    created_at: datetime


class Chat(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    participants: list[User]
    unread_count: int
    history: list[Message]

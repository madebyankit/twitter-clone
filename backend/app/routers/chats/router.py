"""Chat endpoints: my chats with history, send a message, mark a chat read."""

from fastapi import APIRouter, status

from app.core.db import DbSession
from app.routers.chats.schemas import SendMessageRequest
from app.routers.deps import CurrentUser
from app.services.chats import service
from app.services.chats.schemas import ChatRead, MessageRead

router = APIRouter(prefix="/chats", tags=["chats"])


@router.get("", response_model=list[ChatRead], summary="My chats with full message history")
def get_chats(user: CurrentUser, db: DbSession) -> list[ChatRead]:
    return service.list_chats(db, user.id)


@router.post("/{chat_id}/messages", response_model=MessageRead, summary="Send a message in a chat")
def send_message(chat_id: int, user: CurrentUser, db: DbSession, req: SendMessageRequest) -> MessageRead:
    return service.send_message(db, user.id, chat_id, req.text)


@router.post(
    "/{chat_id}/read",
    status_code=status.HTTP_204_NO_CONTENT,
    response_model=None,
    summary="Mark the other participant's messages as read",
)
def mark_chat_read(chat_id: int, user: CurrentUser, db: DbSession) -> None:
    service.mark_read(db, user.id, chat_id)

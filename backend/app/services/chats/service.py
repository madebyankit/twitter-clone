"""One-to-one chats and their messages."""

from collections import defaultdict

from sqlalchemy import func, or_, select, update
from sqlalchemy.orm import Session, aliased

from app.core.errors import AuthorizationError, NotFoundError
from app.models import Chat, Message, User
from app.services.chats.schemas import ChatParticipant, ChatRead, MessageRead


def _get_chat_as_participant(db: Session, chat_id: int, user_id: int) -> Chat:
    chat = db.get(Chat, chat_id)
    if chat is None:
        raise NotFoundError("Chat not found.")
    if user_id not in (chat.user_1, chat.user_2):
        raise AuthorizationError("Not a participant in this chat.")
    return chat


def list_chats(db: Session, user_id: int) -> list[ChatRead]:
    user_1, user_2 = aliased(User), aliased(User)
    rows = db.execute(
        select(Chat, user_1, user_2)
        .join(user_1, user_1.id == Chat.user_1)
        .join(user_2, user_2.id == Chat.user_2)
        .where(or_(Chat.user_1 == user_id, Chat.user_2 == user_id))
        .order_by(Chat.id)
    ).all()
    chat_ids = [chat.id for chat, _, _ in rows]

    unread_counts = dict(
        db.execute(
            select(Message.chat_id, func.count(Message.id))
            .where(Message.chat_id.in_(chat_ids), Message.is_read.is_(False), Message.sender_id != user_id)
            .group_by(Message.chat_id)
        ).all()
    )
    history: dict[int, list[MessageRead]] = defaultdict(list)
    for message in db.scalars(
        select(Message).where(Message.chat_id.in_(chat_ids)).order_by(Message.created_at, Message.id)
    ):
        history[message.chat_id].append(MessageRead.model_validate(message))

    return [
        ChatRead(
            id=chat.id,
            participants=[ChatParticipant.model_validate(first), ChatParticipant.model_validate(second)],
            unread_count=unread_counts.get(chat.id, 0),
            history=history[chat.id],
        )
        for chat, first, second in rows
    ]


def send_message(db: Session, user_id: int, chat_id: int, text: str) -> MessageRead:
    _get_chat_as_participant(db, chat_id, user_id)
    message = Message(chat_id=chat_id, sender_id=user_id, text=text)
    db.add(message)
    db.flush()
    return MessageRead.model_validate(message)


def mark_read(db: Session, user_id: int, chat_id: int) -> None:
    """Mark every message the other participant sent in this chat as read."""
    _get_chat_as_participant(db, chat_id, user_id)
    db.execute(
        update(Message)
        .where(Message.chat_id == chat_id, Message.sender_id != user_id, Message.is_read.is_(False))
        .values(is_read=True)
    )

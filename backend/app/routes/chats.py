from collections import defaultdict
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import func, or_, select
from sqlalchemy.orm import Session, aliased

from app.database import get_db
from app.models import Chat, Message, User
from app.schemas.chat import Chat as ChatSchema
from app.schemas.chat import CreateMessage
from app.schemas.chat import Message as MessageSchema
from app.schemas.user import User as UserSchema

from .auth import get_current_user

router = APIRouter(prefix="/chats", tags=["chats"])

db_dependency = Annotated[Session, Depends(get_db)]
user_dependency = Annotated[UserSchema, Depends(get_current_user)]


@router.get("", response_model=list[ChatSchema])
async def get_chats(cur_user: user_dependency, db: db_dependency) -> list[ChatSchema]:
    if cur_user is None:
        raise HTTPException(status_code=401, detail="Authentication Failed")
    response = []
    # get all chat and user data
    user_1_alias = aliased(User)
    user_2_alias = aliased(User)
    chats_data = db.execute(
        select(Chat, user_1_alias, user_2_alias)
        .join(user_1_alias, user_1_alias.id == Chat.user_1)
        .join(user_2_alias, user_2_alias.id == Chat.user_2)
        .where(or_(user_1_alias.id == cur_user.id, user_2_alias.id == cur_user.id))
    ).all()

    # get all chat ids from chat data
    chat_ids = [chat.id for chat, _, _ in chats_data]

    # get unread count in a dict (chat id, unread count)
    unread_count_by_chat = dict(
        db.execute(
            select(Message.chat_id, func.count(Message.id))
            .where(Message.is_read.is_(False), Message.chat_id.in_(chat_ids))
            .group_by(Message.chat_id)
        ).all()
    )

    # get all messages for all chats
    all_messages = db.scalars(select(Message).where(Message.chat_id.in_(chat_ids))).all()
    # filter through and build message object (chat_id, message[])
    messages_by_chat: dict[int, list] = defaultdict(list)
    for message in all_messages:
        messages_by_chat[message.chat_id].append(
            {
                "id": message.id,
                "text": message.text,
                "sender_id": message.sender_id,
                "is_read": message.is_read,
                "created_at": message.created_at,
            }
        )

    # build the response object
    for chat, user1, user2 in chats_data:
        unread_count = unread_count_by_chat.get(chat.id, 0)
        history = messages_by_chat.get(chat.id, [])
        response.append(
            {
                "id": chat.id,
                "participants": [
                    {
                        "id": user1.id,
                        "name": user1.name,
                        "username": user1.username,
                        "profile_img_url": user1.profile_img_url,
                    },
                    {
                        "id": user2.id,
                        "name": user2.name,
                        "username": user2.username,
                        "profile_img_url": user2.profile_img_url,
                    },
                ],
                "unread_count": unread_count,
                "history": history,
            }
        )

    return response


@router.post("/{chat_id}/messages", response_model=MessageSchema)
async def create_message(
    chat_id: int, cur_user: user_dependency, db: db_dependency, req: CreateMessage
) -> MessageSchema:
    if cur_user is None:
        raise HTTPException(status_code=401, detail="Authentication Failed")

    chat = db.get(Chat, chat_id)
    if chat is None:
        raise HTTPException(status_code=404, detail="Chat not found")

    if cur_user.id not in (chat.user_1, chat.user_2):
        raise HTTPException(status_code=403, detail="Not a participant in this chat")

    message = Message(chat_id=chat_id, sender_id=cur_user.id, text=req.text)
    db.add(message)
    db.commit()
    db.refresh(message)

    response = {
        "id": message.id,
        "text": message.text,
        "sender_id": message.sender_id,
        "is_read": message.is_read,
        "created_at": message.created_at,
    }

    return response

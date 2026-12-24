from sqlalchemy import ForeignKey, Integer
from sqlalchemy.orm import Mapped, mapped_column

from app.core.db import Base


class Chat(Base):
    __tablename__ = "chats"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    user_1: Mapped[int] = mapped_column(ForeignKey("users.id"), nullable=False, index=True)
    user_2: Mapped[int] = mapped_column(ForeignKey("users.id"), nullable=False, index=True)

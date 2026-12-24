"""Registration and login."""

from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.core.errors import AuthenticationError, ConflictError
from app.core.logging import logger
from app.core.security import create_access_token, hash_password, verify_password
from app.models import User
from app.services.auth.schemas import Token
from app.services.users.schemas import UserRead


def register(db: Session, *, name: str, username: str, email: str, password: str) -> UserRead:
    if db.scalar(select(User.id).where(User.username == username)) is not None:
        raise ConflictError("Username already taken.", details={"field": "username"})
    if db.scalar(select(User.id).where(User.email == email)) is not None:
        raise ConflictError("Email already registered.", details={"field": "email"})

    user = User(name=name, username=username, email=email, password_hash=hash_password(password))
    db.add(user)
    try:
        db.flush()
    except IntegrityError as exc:  # another request registered the same username/email in between
        raise ConflictError("Username or email already taken.") from exc
    logger.info("user_registered", user_id=user.id)
    return UserRead.model_validate(user)


def login(db: Session, *, username: str, password: str) -> Token:
    user = db.scalar(select(User).where(User.username == username))
    # Always verify (against a dummy hash for unknown users) so response time does not reveal which usernames exist.
    password_ok = verify_password(password, user.password_hash if user else None)
    if user is None or not password_ok:
        raise AuthenticationError("Incorrect username or password.")
    return Token(access_token=create_access_token(user.id, user.username))

"""Password hashing (argon2) and JWT access tokens."""

from datetime import UTC, datetime, timedelta

import jwt
from pwdlib import PasswordHash

from app.core.config import settings
from app.core.errors import AuthenticationError

_password_hash = PasswordHash.recommended()
# Hash of a random string: verifying against it keeps login timing the same whether or not the user exists.
_DUMMY_HASH = _password_hash.hash("timing-equaliser")


def hash_password(password: str) -> str:
    return _password_hash.hash(password)


def verify_password(password: str, password_hash: str | None) -> bool:
    if password_hash is None:
        _password_hash.verify(password, _DUMMY_HASH)
        return False
    return _password_hash.verify(password, password_hash)


def create_access_token(user_id: int, username: str) -> str:
    expire = datetime.now(UTC) + timedelta(minutes=settings.access_token_expire_minutes)
    payload = {"id": user_id, "username": username, "exp": expire}
    return jwt.encode(payload, settings.secret_key, algorithm=settings.algorithm)


def decode_access_token(token: str) -> int:
    """Return the user id in a valid token; raise AuthenticationError otherwise."""
    try:
        payload = jwt.decode(token, settings.secret_key, algorithms=[settings.algorithm])
    except jwt.InvalidTokenError as exc:
        raise AuthenticationError("Could not validate user.") from exc
    user_id = payload.get("id")
    if not isinstance(user_id, int):
        raise AuthenticationError("Could not validate user.")
    return user_id

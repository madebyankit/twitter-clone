"""Dependencies shared by routers: the authenticated user."""

from typing import Annotated

from fastapi import Depends
from fastapi.security import OAuth2PasswordBearer

from app.core.db import DbSession
from app.core.errors import AuthenticationError
from app.core.security import decode_access_token
from app.models import User

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="auth/token")


def get_current_user(db: DbSession, token: Annotated[str, Depends(oauth2_scheme)]) -> User:
    user = db.get(User, decode_access_token(token))
    if user is None:
        raise AuthenticationError("Could not validate user.")
    return user


CurrentUser = Annotated[User, Depends(get_current_user)]

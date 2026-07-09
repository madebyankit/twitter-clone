from fastapi import APIRouter, Depends, HTTPException, status
from typing import Annotated
from datetime import datetime, timedelta, timezone

from app.config import settings

from app.models import User
from app.schemas.user import CreateUserReq, Token, User as UserSchema, LoginRequest
from app.database import get_db

from sqlalchemy import select
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

import jwt
from pwdlib import PasswordHash
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm

pass_context = PasswordHash.recommended()
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="auth/token")
form_dependency = Annotated[OAuth2PasswordRequestForm, Depends()]
db_dependency = Annotated[Session, Depends(get_db)]

router = APIRouter(prefix="/auth", tags=["auth"])


# ------VERIFY PASSWORD AGAINST HASH------------
def verify_password(plain_password, hashed_password) -> bool:
    return pass_context.verify(plain_password, hashed_password)


# ------GET PASSWORD AGAINST HASH---------------
def get_password_hash(password):
    return pass_context.hash(password)


# ------GET USER FROM DB------------------------
def get_user(db, username: str) -> UserSchema:
    return db.scalar(select(User).where(User.username == username))


# ------AUTHENTICATE USER AGAINST DB-----------
def authenticate_user(db, username: str, password: str) -> UserSchema:
    user = get_user(db, username)
    if not user:
        verify_password("dummy", get_password_hash("dummy"))
        return False
    if not verify_password(password, user.password_hash):
        return False
    return user


# ------CREATE JWT TOKEN------------------------
def create_access_token(id: int, username: str, expires_delta: timedelta | None = None):
    if expires_delta:
        expire = datetime.now(timezone.utc) + expires_delta
    else:
        expire = datetime.now(timezone.utc) + timedelta(
            minutes=settings.access_token_expire_minutes
        )
    encode = {"id": id, "username": username}
    encode.update({"exp": expire})
    return jwt.encode(encode, settings.secret_key, algorithm=settings.algorithm)


# ------GET USER FROM DB BY TOKEN INFO----------
async def get_current_user(
    db: db_dependency, token: Annotated[str, Depends(oauth2_scheme)]
) -> UserSchema:
    try:
        payload = jwt.decode(
            token, settings.secret_key, algorithms=[settings.algorithm]
        )
        username: str = payload.get("username")
        id: int = payload.get("id")
        if username is None or id is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Could not validate user.",
            )
        user = get_user(db, username)
        if user is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Could not validate user.",
            )
        return user
    except jwt.InvalidTokenError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Could not validate user."
        )


# ------IF LOGIN SUCCESSFULL, RETURN TOKEN-------
@router.post("/token", response_model=Token)
async def login_for_access_token(
    form_data: form_dependency, db: db_dependency
) -> Token:
    user = authenticate_user(db, form_data.username, form_data.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Could not validate user."
        )
    token = create_access_token(user.id, user.username)
    return {"access_token": token, "token_type": "bearer"}


# ------CREATE USER, IF DOES NOT EXIST-----------
@router.post("/new", status_code=status.HTTP_201_CREATED)
async def create_user(db: db_dependency, new_user: CreateUserReq):
    if get_user(db, new_user.username):
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT, detail="User already registered."
        )
    new_user_model = User(
        name=new_user.name,
        username=new_user.username,
        email=new_user.email,
        password_hash=get_password_hash(new_user.password),
    )
    db.add(new_user_model)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT, detail="Username already taken."
        )
    return {"User Created Successfully": new_user_model.username}

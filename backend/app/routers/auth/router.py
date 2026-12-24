"""Auth endpoints: register and log in (OAuth2 password flow, returns a JWT)."""

from typing import Annotated

from fastapi import APIRouter, Depends, status
from fastapi.security import OAuth2PasswordRequestForm

from app.core.db import DbSession
from app.routers.auth.schemas import RegisterRequest
from app.services.auth import service
from app.services.auth.schemas import Token
from app.services.users.schemas import UserRead

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/token", response_model=Token, summary="Log in with username and password")
def login(form: Annotated[OAuth2PasswordRequestForm, Depends()], db: DbSession) -> Token:
    return service.login(db, username=form.username, password=form.password)


@router.post("/new", response_model=UserRead, status_code=status.HTTP_201_CREATED, summary="Register a new user")
def register(req: RegisterRequest, db: DbSession) -> UserRead:
    return service.register(db, name=req.name, username=req.username, email=req.email, password=req.password)

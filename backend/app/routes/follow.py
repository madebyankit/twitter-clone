from typing import Annotated
from fastapi import APIRouter, Depends, Query, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import and_, select, func

from app.database import get_db
from app.schemas.user import (
    User as UserSchema,
)
from app.models import Follow
from app.services.follow import check_follow

from .auth import get_current_user

router = APIRouter(prefix="/follow", tags=["follow"])

db_dependency = Annotated[Session, Depends(get_db)]
user_dependency = Annotated[UserSchema, Depends(get_current_user)]


@router.post("")
async def follow_user(
    cur_user: user_dependency, db: db_dependency, uid: Annotated[int, Query()]
):
    if cur_user is None:
        raise HTTPException(status_code=401, detail="Authentication Failed")

    if await check_follow(cur_user.id, uid, db):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User already follows this user",
        )

    follow = Follow(follower_id=cur_user.id, following_id=uid)
    db.add(follow)
    db.commit()
    db.refresh(follow)
    return {"status": "follow successful"}


@router.delete("/un")
async def unfollow_user(
    cur_user: user_dependency, db: db_dependency, uid: Annotated[int, Query()]
):
    if cur_user is None:
        raise HTTPException(status_code=401, detail="Authentication Failed")

    if await check_follow(cur_user.id, uid, db):
        follow = db.scalar(
            select(Follow).where(
                (and_(Follow.follower_id == cur_user.id, Follow.following_id == uid))
            )
        )
        db.delete(follow)
        db.commit()
        return {"status": "unfollow successful"}
    raise HTTPException(
        status_code=status.HTTP_400_BAD_REQUEST,
        detail="User does not follow this user.",
    )


@router.delete("/rm")
async def remove_follow(
    cur_user: user_dependency, db: db_dependency, uid: Annotated[int, Query()]
):
    if cur_user is None:
        raise HTTPException(status_code=401, detail="Authentication Failed")

    if await check_follow(uid, cur_user.id, db):
        follow = db.scalar(
            select(Follow).where(
                (and_(Follow.follower_id == uid, Follow.following_id == cur_user.id))
            )
        )
        db.delete(follow)
        db.commit()
        return {"status": "unfollow successful"}
    raise HTTPException(
        status_code=status.HTTP_400_BAD_REQUEST,
        detail="User does not follow this user.",
    )


@router.get("/status")
async def get_follow_status(
    cur_user: user_dependency, db: db_dependency, uid: Annotated[int, Query()]
):
    if cur_user is None:
        raise HTTPException(status_code=401, detail="Authentication Failed")
    follower = await check_follow(cur_user.id, uid, db)
    following = await check_follow(uid, cur_user.id, db)

    return {"follower": follower, "following": following}

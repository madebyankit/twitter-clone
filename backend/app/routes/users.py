from typing import Annotated
from fastapi import APIRouter, Depends, Query, HTTPException, Request
from pydantic import BaseModel
from sqlalchemy.orm import Session
from sqlalchemy import select, func

from app.database import get_db
from app.schemas.user import (
    UserPreview,
    UserProfile,
    ListUserReqBody,
    User as UserSchema,
)
from app.models import User, Follow, Post

from .auth import get_current_user

router = APIRouter(prefix="/user", tags=["users"])

db_dependency = Annotated[Session, Depends(get_db)]
user_dependency = Annotated[UserSchema, Depends(get_current_user)]


@router.post("/ids", response_model=list[UserPreview])
async def get_users_by_ids(
    cur_user: user_dependency, db: db_dependency, req: ListUserReqBody
) -> list[UserPreview]:
    if cur_user is None:
        raise HTTPException(status_code=401, detail="Authentication Failed")
    req_ids = req.ids
    response = []
    if req_ids is None:
        # get all users
        users_data = db.scalars(select(User)).all()
    else:
        # get users only where ids match
        users_data = db.scalars(select(User).where(User.id.in_(req_ids))).all()

    # get all user ids out of data
    user_ids = [user.id for user in users_data]

    # get a dict of (user id, follow count)
    follow_count_by_user = dict(
        db.execute(
            select(User.id, func.count(Follow.id))
            .join(User, User.id == Follow.following_id)
            .where(Follow.following_id.in_(user_ids))
            .group_by(Follow.following_id)
        ).all()
    )

    for user in users_data:
        follow_count = follow_count_by_user.get(user.id, 0)
        response.append(
            {
                "id": user.id,
                "name": user.name,
                "username": user.username,
                "profile_img_url": user.profile_img_url,
                "follower_count": follow_count,
            }
        )
    return response


@router.get("/search", response_model=list[UserPreview])
async def get_user(
    cur_user: user_dependency, db: db_dependency, q: Annotated[str, Query(min_length=1)]
) -> list[UserPreview]:
    if cur_user is None:
        raise HTTPException(status_code=401, detail="Authentication Failed")
    response = []
    # get all users
    q_safe = q.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")
    users_data = db.scalars(select(User).where(User.name.ilike(f"%{q_safe}%"))).all()

    # get all user ids out of data
    user_ids = [user.id for user in users_data]

    # get a dict of (user id, follow count)
    follow_count_by_user = dict(
        db.execute(
            select(User.id, func.count(Follow.id))
            .join(User, User.id == Follow.following_id)
            .where(Follow.following_id.in_(user_ids))
            .group_by(Follow.following_id)
        ).all()
    )

    for user in users_data:
        follow_count = follow_count_by_user.get(user.id, 0)
        response.append(
            {
                "id": user.id,
                "name": user.name,
                "username": user.username,
                "profile_img_url": user.profile_img_url,
                "follower_count": follow_count,
            }
        )
    return response


@router.get("/profile", response_model=UserProfile)
async def get_user_profile(
    cur_user: user_dependency, db: db_dependency, q: Annotated[str, Query(min_length=1)]
) -> UserProfile:
    if cur_user is None:
        raise HTTPException(status_code=401, detail="Authentication Failed")
    response = []
    user_data = db.scalar(select(User).where(User.username == q))
    if not user_data:
        raise HTTPException(status_code=404, detail="User not found")

    posts = db.scalars(select(Post.id).where(Post.user_id == user_data.id)).all()
    followers = db.scalars(
        select(Follow.follower_id).where(Follow.following_id == user_data.id)
    ).all()
    following = db.scalars(
        select(Follow.following_id).where(Follow.follower_id == user_data.id)
    ).all()
    response = {
        "base_data": {
            "id": user_data.id,
            "name": user_data.name,
            "username": user_data.username,
            "email": user_data.email,
            "bio": user_data.bio,
            "profile_img_url": user_data.profile_img_url,
            "created_at": user_data.created_at,
        },
        "posts": posts,
        "followers": followers,
        "following": following,
    }
    return response

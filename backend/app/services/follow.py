from fastapi import HTTPException, status
from sqlalchemy import and_, select

from app.models.follow import Follow


async def check_follow(follower: int, following: int, db) -> bool:
    if follower == following:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Same user can not follow/unfollow themselves",
        )
    follow = db.scalar(select(Follow.id).where(and_(Follow.follower_id == follower, Follow.following_id == following)))
    return follow is not None

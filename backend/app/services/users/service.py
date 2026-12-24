"""User lookups: previews with follower counts, search and profiles."""

from collections.abc import Sequence

from sqlalchemy import func, or_, select
from sqlalchemy.orm import Session

from app.core.errors import NotFoundError
from app.models import Follow, Post, User
from app.services.users.schemas import UserPreview, UserProfile, UserPublic


def _previews(db: Session, viewer_id: int, users: Sequence[User]) -> list[UserPreview]:
    user_ids = [user.id for user in users]
    follower_counts = dict(
        db.execute(
            select(Follow.following_id, func.count(Follow.id))
            .where(Follow.following_id.in_(user_ids))
            .group_by(Follow.following_id)
        ).all()
    )
    followed_by_viewer = set(
        db.scalars(
            select(Follow.following_id).where(Follow.follower_id == viewer_id, Follow.following_id.in_(user_ids))
        )
    )
    return [
        UserPreview(
            id=user.id,
            name=user.name,
            username=user.username,
            bio=user.bio,
            profile_img_url=user.profile_img_url,
            follower_count=follower_counts.get(user.id, 0),
            is_following=user.id in followed_by_viewer,
        )
        for user in users
    ]


def list_previews(db: Session, viewer_id: int, ids: list[int] | None) -> list[UserPreview]:
    """Previews for the given user ids, or for every user when ids is None."""
    query = select(User).order_by(User.id) if ids is None else select(User).where(User.id.in_(ids)).order_by(User.id)
    return _previews(db, viewer_id, db.scalars(query).all())


def search(db: Session, viewer_id: int, query: str) -> list[UserPreview]:
    """Users whose name or username contains the query, case-insensitively. % and _ match literally."""
    escaped = query.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")
    pattern = f"%{escaped}%"
    users = db.scalars(select(User).where(or_(User.name.ilike(pattern), User.username.ilike(pattern)))).all()
    return _previews(db, viewer_id, users)


def get_profile(db: Session, username: str) -> UserProfile:
    user = db.scalar(select(User).where(User.username == username))
    if user is None:
        raise NotFoundError("User not found.")
    return UserProfile(
        base_data=UserPublic.model_validate(user),
        posts=list(db.scalars(select(Post.id).where(Post.user_id == user.id))),
        followers=list(db.scalars(select(Follow.follower_id).where(Follow.following_id == user.id))),
        following=list(db.scalars(select(Follow.following_id).where(Follow.follower_id == user.id))),
    )

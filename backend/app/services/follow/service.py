"""Follow relationships between users."""

from sqlalchemy import delete, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.core.errors import ConflictError, NotFoundError, ValidationError
from app.models import Follow, User
from app.services.follow.schemas import FollowStatus


def _follows(db: Session, follower_id: int, following_id: int) -> bool:
    query = select(Follow.id).where(Follow.follower_id == follower_id, Follow.following_id == following_id)
    return db.scalar(query) is not None


def _delete_follow(db: Session, follower_id: int, following_id: int) -> bool:
    result = db.execute(delete(Follow).where(Follow.follower_id == follower_id, Follow.following_id == following_id))
    return result.rowcount > 0


def follow(db: Session, user_id: int, target_id: int) -> None:
    if user_id == target_id:
        raise ValidationError("You cannot follow yourself.")
    if db.get(User, target_id) is None:
        raise NotFoundError("User not found.")
    if _follows(db, user_id, target_id):
        raise ConflictError("You already follow this user.")
    db.add(Follow(follower_id=user_id, following_id=target_id))
    try:
        db.flush()
    except IntegrityError as exc:  # a concurrent request (e.g. a double click) created the same follow
        raise ConflictError("You already follow this user.") from exc


def unfollow(db: Session, user_id: int, target_id: int) -> None:
    if not _delete_follow(db, user_id, target_id):
        raise ValidationError("You do not follow this user.")


def remove_follower(db: Session, user_id: int, follower_id: int) -> None:
    if not _delete_follow(db, follower_id, user_id):
        raise ValidationError("This user does not follow you.")


def get_status(db: Session, user_id: int, other_id: int) -> FollowStatus:
    return FollowStatus(follower=_follows(db, user_id, other_id), following=_follows(db, other_id, user_id))

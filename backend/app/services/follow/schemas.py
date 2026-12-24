from pydantic import BaseModel


class FollowStatus(BaseModel):
    follower: bool
    """The current user follows the other user."""
    following: bool
    """The other user follows the current user."""

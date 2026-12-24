"""Posts and comments."""

from collections import defaultdict

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.clients.storage import ImageStorage
from app.core.errors import NotFoundError
from app.core.logging import logger
from app.models import Comment, Like, Post, User
from app.services.posts.images import validate_image
from app.services.posts.schemas import CommentRead, PostContent, PostHeader, PostMetric, PostRead


def _comment_read(comment: Comment, author: User) -> CommentRead:
    return CommentRead(
        id=comment.id,
        text=comment.text,
        posted_by=author.name,
        user_id=author.id,
        profile_img_url=author.profile_img_url,
    )


def _post_read(post: Post, author: User, like_count: int, comments: list[CommentRead]) -> PostRead:
    return PostRead(
        header=PostHeader(
            id=post.id,
            name=author.name,
            username=author.username,
            profile_img_url=author.profile_img_url,
            created_at=post.created_at,
        ),
        content=PostContent(tweet=post.tweet, post_img_url=post.post_img_url),
        metric=PostMetric(like_count=like_count, comment_count=len(comments), retweet_count=0),
        comment=comments,
    )


def list_posts(db: Session, ids: list[int] | None) -> list[PostRead]:
    """Posts newest first, with like counts and comments. All posts when ids is None."""
    query = select(Post, User).join(User, User.id == Post.user_id).order_by(Post.created_at.desc())
    if ids is not None:
        query = query.where(Post.id.in_(ids))
    rows = db.execute(query).all()
    post_ids = [post.id for post, _ in rows]

    like_counts = dict(
        db.execute(
            select(Like.post_id, func.count(Like.id)).where(Like.post_id.in_(post_ids)).group_by(Like.post_id)
        ).all()
    )
    comments_by_post: dict[int, list[CommentRead]] = defaultdict(list)
    for comment, author in db.execute(
        select(Comment, User)
        .join(User, User.id == Comment.user_id)
        .where(Comment.post_id.in_(post_ids))
        .order_by(Comment.created_at)
    ).all():
        comments_by_post[comment.post_id].append(_comment_read(comment, author))

    return [_post_read(post, author, like_counts.get(post.id, 0), comments_by_post[post.id]) for post, author in rows]


async def create_post(
    db: Session, storage: ImageStorage, author: User, tweet: str, image: bytes | None = None
) -> PostRead:
    image_url = None
    if image is not None:
        image_url = await storage.save(image, validate_image(image))
    post = Post(user_id=author.id, tweet=tweet, post_img_url=image_url)
    db.add(post)
    db.flush()
    logger.info("post_created", post_id=post.id, has_image=image_url is not None)
    return _post_read(post, author, like_count=0, comments=[])


def create_comment(db: Session, author: User, post_id: int, text: str) -> CommentRead:
    if db.get(Post, post_id) is None:
        raise NotFoundError("Post not found.")
    comment = Comment(post_id=post_id, user_id=author.id, text=text)
    db.add(comment)
    db.flush()
    return _comment_read(comment, author)

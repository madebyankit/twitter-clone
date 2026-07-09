# import logging
# logger=logging.getLogger("uvicorn.error")

from cloudinary.uploader import upload
from typing import Annotated
from fastapi import APIRouter, Depends, Form, HTTPException, status
from fastapi.concurrency import run_in_threadpool

from sqlalchemy.orm import Session
from sqlalchemy import select, func
from collections import defaultdict

from app.database import get_db
from app.models import Comment, Like, Post, User
from app.schemas.post import (
    CreatePost,
    ListPostReqBody,
    PostRead,
    CreateComment,
    Comment as CommentSchema,
)
from app.schemas.user import User as UserSchema
from app.services.post import validate_image

from .auth import get_current_user

router = APIRouter(prefix="/posts", tags=["posts"])

db_dependency = Annotated[Session, Depends(get_db)]
user_dependency = Annotated[UserSchema, Depends(get_current_user)]


@router.post("/ids", response_model=list[PostRead])
async def get_posts(
    cur_user: user_dependency, db: db_dependency, req: ListPostReqBody
) -> list[PostRead]:
    if cur_user is None:
        raise HTTPException(status_code=401, detail="Authentication Failed")
    req_ids = req.ids
    response = []
    if req_ids is None:
        # get all posts
        posts_data = db.execute(
            select(Post, User)
            .join(User, User.id == Post.user_id)
            .order_by(Post.created_at.desc())
        ).all()
    else:
        # get posts only where ids match
        posts_data = db.execute(
            select(Post, User)
            .join(User, User.id == Post.user_id)
            .where(Post.id.in_(req_ids))
            .order_by(Post.created_at.desc())
        ).all()

    # get all post ids from post data
    post_ids = [post.id for post, _ in posts_data]

    # get a dict like (post id, like count)
    like_count_by_post = dict(
        db.execute(
            select(Like.post_id, func.count(Like.post_id))
            .where(Like.post_id.in_(post_ids))
            .group_by(Like.post_id)
        ).all()
    )

    # get all comments for all post_ids with pair of (comment, user)
    all_comments = db.execute(
        select(Comment, User)
        .where(Comment.post_id.in_(post_ids))
        .join(User, User.id == Comment.user_id)
    ).all()
    # filter through and prepare comment object similarly (post_id, comments[])
    comments_by_post: dict[int, list] = defaultdict(list)
    # defaultdict() -> when fetching data out of dict, if key not found, this lets us return some default value
    for comment, comment_user in all_comments:
        comments_by_post[comment.post_id].append(
            {
                "id": comment.id,
                "text": comment.text,
                "posted_by": comment_user.name,
                "user_id": comment_user.id,
                "profile_img_url": comment_user.profile_img_url,
            }
        )

    # build post object by taking info from above
    for post, user in posts_data:
        like_count = like_count_by_post.get(post.id, 0)
        comments = comments_by_post.get(post.id, [])
        response.append(
            {
                "header": {
                    "id": post.id,
                    "name": user.name,
                    "username": user.username,
                    "profile_img_url": user.profile_img_url,
                    "created_at": post.created_at,
                },
                "content": {"tweet": post.tweet, "post_img_url": post.post_img_url},
                "metric": {
                    "like_count": like_count,
                    "comment_count": len(comments),
                    "retweet_count": 0,
                },
                "comment": comments,
            }
        )
    return response


@router.post("", response_model=PostRead)
async def create_post(
    cur_user: user_dependency,
    db: db_dependency,
    post_data: Annotated[CreatePost, Form()],
) -> PostRead:
    if cur_user is None:
        raise HTTPException(status_code=401, detail="Authentication Failed")

    if post_data.image is not None:
        await validate_image(post_data.image)
        try:
            file_bytes = await post_data.image.read()
            url = await run_in_threadpool(upload, file_bytes)
        except Exception:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to upload image.",
            )
        post = Post(
            user_id=cur_user.id, tweet=post_data.tweet, post_img_url=url["secure_url"]
        )
    else:
        post = Post(user_id=cur_user.id, tweet=post_data.tweet, post_img_url=None)

    db.add(post)
    db.commit()
    db.refresh(post)

    # Build response in same shape as get_posts
    response = {
        "header": {
            "id": post.id,
            "name": cur_user.name,
            "username": cur_user.username,
            "profile_img_url": cur_user.profile_img_url,
            "created_at": post.created_at,
        },
        "content": {"tweet": post.tweet, "post_img_url": post.post_img_url},
        "metric": {"like_count": 0, "comment_count": 0, "retweet_count": 0},
        "comment": [],
    }

    return response


@router.post("/comments", response_model=CommentSchema)
async def create_comment(
    cur_user: user_dependency, db: db_dependency, req: CreateComment
) -> CommentSchema:
    if cur_user is None:
        raise HTTPException(status_code=401, detail="Authentication Failed")

    post = db.get(Post, req.post_id)
    if post is None:
        raise HTTPException(status_code=404, detail="Post not found")

    comment = Comment(post_id=req.post_id, user_id=cur_user.id, text=req.text)
    db.add(comment)
    db.commit()
    db.refresh(comment)

    response = {
        "id": comment.id,
        "text": comment.text,
        "posted_by": cur_user.name,
        "user_id": cur_user.id,
        "profile_img_url": cur_user.profile_img_url,
    }

    return response

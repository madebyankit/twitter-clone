from app.routes.posts import router as posts_router
from app.routes.users import router as users_router
from app.routes.chats import router as chats_router
from app.routes.auth import router as auth_router
from app.routes.follow import router as follow_router

__all__ = [
    "posts_router",
    "users_router",
    "chats_router",
    "auth_router",
    "follow_router",
]

"""App factory: logging, middleware, error handlers, static uploads and routers."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.core.config import settings
from app.core.errors import register_exception_handlers
from app.core.logging import add_request_logging, configure_logging
from app.routers.auth.router import router as auth_router
from app.routers.chats.router import router as chats_router
from app.routers.follow.router import router as follow_router
from app.routers.posts.router import router as posts_router
from app.routers.users.router import router as users_router


def create_app() -> FastAPI:
    configure_logging()
    app = FastAPI(
        title="Twitter Clone API",
        description="Backend powering the Twitter clone app.",
        version="0.1.0",
        # Operation ids = route function names, so the generated frontend client gets names like `getPosts`.
        generate_unique_id_function=lambda route: route.name,
    )
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origin_list,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
    add_request_logging(app)
    register_exception_handlers(app)

    # Locally stored uploads (used when Cloudinary is not configured).
    settings.upload_dir.mkdir(parents=True, exist_ok=True)
    app.mount("/uploads", StaticFiles(directory=settings.upload_dir), name="uploads")

    @app.get("/health", tags=["meta"], summary="Liveness check")
    def health() -> dict[str, str]:
        return {"status": "Ok"}

    for router in (auth_router, users_router, follow_router, posts_router, chats_router):
        app.include_router(router)
    return app


app = create_app()

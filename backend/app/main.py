from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.config import settings
from app.database import Base, engine
from app.routes import (
    auth_router,
    chats_router,
    follow_router,
    posts_router,
    users_router,
)

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Ankit Twitter Clone API",
    description="Backend powering the working of Twitter Clone App.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Locally stored uploads (used when Cloudinary is not configured).
settings.upload_dir.mkdir(parents=True, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=settings.upload_dir), name="uploads")


@app.get("/health", tags=["meta"])
def health() -> dict[str, str]:
    return {"status": "Ok"}


app.include_router(posts_router)
app.include_router(users_router)
app.include_router(chats_router)
app.include_router(auth_router)
app.include_router(follow_router)

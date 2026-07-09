from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import cloudinary

from app.database import Base, engine

from app.config import settings

from app.routes import (
    posts_router,
    users_router,
    chats_router,
    auth_router,
    follow_router,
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

cloudinary.config(
    cloud_name=settings.cloud_name,
    api_key=settings.cloudinary_key,
    api_secret=settings.cloudinary_api_secret,
    secure=True,
)


@app.get("/health", tags=["meta"])
def health() -> dict[str, str]:
    return {"status": "Ok"}


app.include_router(posts_router)
app.include_router(users_router)
app.include_router(chats_router)
app.include_router(auth_router)
app.include_router(follow_router)

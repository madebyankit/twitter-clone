import cloudinary
import cloudinary.exceptions
import cloudinary.uploader
from fastapi.concurrency import run_in_threadpool

from app.clients.storage.base import ImageStorage, ImageStorageError


class CloudinaryStorage(ImageStorage):
    def __init__(self, cloud_name: str, api_key: str, api_secret: str) -> None:
        cloudinary.config(cloud_name=cloud_name, api_key=api_key, api_secret=api_secret, secure=True)

    async def save(self, data: bytes, extension: str) -> str:
        try:
            result = await run_in_threadpool(cloudinary.uploader.upload, data)
        except (cloudinary.exceptions.Error, OSError) as exc:
            raise ImageStorageError(str(exc)) from exc
        return result["secure_url"]

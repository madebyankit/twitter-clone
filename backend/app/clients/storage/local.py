import uuid
from pathlib import Path

from fastapi.concurrency import run_in_threadpool

from app.clients.storage.base import ImageStorage, ImageStorageError


class LocalStorage(ImageStorage):
    """Saves uploads to a folder the API serves at /uploads. Used when Cloudinary is not configured."""

    def __init__(self, directory: Path, public_url_prefix: str) -> None:
        self.directory = directory
        self.public_url_prefix = public_url_prefix

    async def save(self, data: bytes, extension: str) -> str:
        filename = f"{uuid.uuid4().hex}.{extension}"
        try:
            self.directory.mkdir(parents=True, exist_ok=True)
            await run_in_threadpool((self.directory / filename).write_bytes, data)
        except OSError as exc:
            raise ImageStorageError(str(exc)) from exc
        return f"{self.public_url_prefix}/{filename}"

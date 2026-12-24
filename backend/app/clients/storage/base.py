from abc import ABC, abstractmethod

from app.core.errors import ErrorCode, UpstreamError


class ImageStorageError(UpstreamError):
    """The storage backend could not save the file."""

    code = ErrorCode.UPLOAD_FAILED

    def __init__(self) -> None:
        super().__init__("Failed to upload image.")


class ImageStorage(ABC):
    @abstractmethod
    async def save(self, data: bytes, extension: str) -> str:
        """Store the image bytes and return a public URL for them."""

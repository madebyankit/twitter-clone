from abc import ABC, abstractmethod


class ImageStorageError(Exception):
    """The storage backend could not save the file."""


class ImageStorage(ABC):
    @abstractmethod
    async def save(self, data: bytes, extension: str) -> str:
        """Store the image bytes and return a public URL for them."""

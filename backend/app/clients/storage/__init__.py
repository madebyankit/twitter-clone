"""Image storage: one interface, a Cloudinary adapter and a local-disk adapter."""

from functools import cache

from app.clients.storage.base import ImageStorage
from app.core.config import settings


@cache
def get_image_storage() -> ImageStorage:
    if settings.cloudinary_enabled:
        from app.clients.storage.cloudinary import CloudinaryStorage

        return CloudinaryStorage(settings.cloud_name, settings.cloudinary_key, settings.cloudinary_api_secret)

    from app.clients.storage.local import LocalStorage

    return LocalStorage(settings.upload_dir, f"{settings.public_base_url}/uploads")


__all__ = ["ImageStorage", "get_image_storage"]

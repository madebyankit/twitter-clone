"""Upload checks: size limit and real file type, detected from the bytes rather than trusted from the client."""

from app.core.errors import PayloadTooLargeError, ValidationError

MAX_IMAGE_BYTES = 5 * 1024 * 1024


def detect_image_extension(data: bytes) -> str | None:
    """Identify JPEG, PNG or WebP from the file's leading bytes (magic numbers)."""
    if data.startswith(b"\xff\xd8\xff"):
        return "jpg"
    if data.startswith(b"\x89PNG\r\n\x1a\n"):
        return "png"
    if data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        return "webp"
    return None


def validate_image(data: bytes) -> str:
    """Return the file extension, or raise if the file is too large or not JPEG/PNG/WebP."""
    if len(data) > MAX_IMAGE_BYTES:
        raise PayloadTooLargeError("File too large. Maximum size: 5 MB.")
    extension = detect_image_extension(data)
    if extension is None:
        raise ValidationError("Only JPEG, PNG and WebP images are allowed.")
    return extension

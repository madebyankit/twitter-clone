from fastapi import HTTPException, UploadFile, status

MAX_SIZE = 5 * 1024 * 1024
CHUNK_SIZE = 1024 * 1024


def detect_image_extension(header: bytes) -> str | None:
    """Identify JPEG, PNG or WebP from the file's leading bytes (magic numbers), ignoring the client's claim."""
    if header.startswith(b"\xff\xd8\xff"):
        return "jpg"
    if header.startswith(b"\x89PNG\r\n\x1a\n"):
        return "png"
    if header[:4] == b"RIFF" and header[8:12] == b"WEBP":
        return "webp"
    return None


async def validate_image(image: UploadFile) -> str:
    """Reject files over MAX_SIZE or not JPEG/PNG/WebP. Returns the detected extension."""
    read_file_size = 0
    while chunk := await image.read(CHUNK_SIZE):
        read_file_size += len(chunk)
        if read_file_size > MAX_SIZE:
            raise HTTPException(
                status_code=status.HTTP_413_CONTENT_TOO_LARGE,
                detail="File too large. Maximum size: 5mb.",
            )

    await image.seek(0)
    extension = detect_image_extension(await image.read(16))
    await image.seek(0)  # rewind so the caller can read the whole file

    if extension is None:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="File not allowed")
    return extension

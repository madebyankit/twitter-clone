from fastapi import HTTPException, status, UploadFile
import magic

MAX_SIZE = 5 * 1024 * 1024
CHUNK_SIZE = 1024 * 1024
ALLOWED_TYPES = [
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",
]


async def validate_image(image: UploadFile) -> None:
    read_file_size = 0
    while chunk := await image.read(CHUNK_SIZE):
        read_file_size += len(chunk)
        if read_file_size > MAX_SIZE:
            raise HTTPException(
                status_code=status.HTTP_413_CONTENT_TOO_LARGE,
                detail="File too large. Maximum size: 5mb.",
            )

    await image.seek(0)  # reset position to read header
    header = await image.read(
        2048
    )  # read first 2048 bytes - enough for magic number detection for file type
    await image.seek(0)  # reset position again for file upload if all good

    detected_type = magic.from_buffer(header, mime=True)
    if detected_type not in ALLOWED_TYPES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, detail="File not allowed"
        )

"""The app's error hierarchy. Services raise these; one handler in web.py turns them into JSON responses."""

from enum import StrEnum
from typing import Any

from fastapi import FastAPI, Request, status
from fastapi.responses import JSONResponse

from app.core.logging import logger


class ErrorCode(StrEnum):
    VALIDATION_ERROR = "validation_error"
    UNAUTHENTICATED = "unauthenticated"
    FORBIDDEN = "forbidden"
    NOT_FOUND = "not_found"
    CONFLICT = "conflict"
    PAYLOAD_TOO_LARGE = "payload_too_large"
    UPLOAD_FAILED = "upload_failed"


class AppError(Exception):
    http_status: int = status.HTTP_500_INTERNAL_SERVER_ERROR
    code: ErrorCode
    headers: dict[str, str] | None = None

    def __init__(self, message: str, *, code: ErrorCode | None = None, details: dict[str, Any] | None = None) -> None:
        super().__init__(message)
        self.message = message
        if code is not None:
            self.code = code
        self.details = details or {}


class ValidationError(AppError):
    http_status = status.HTTP_400_BAD_REQUEST
    code = ErrorCode.VALIDATION_ERROR


class AuthenticationError(AppError):
    http_status = status.HTTP_401_UNAUTHORIZED
    code = ErrorCode.UNAUTHENTICATED
    headers = {"WWW-Authenticate": "Bearer"}  # noqa: RUF012 - class-level constant, never mutated


class AuthorizationError(AppError):
    http_status = status.HTTP_403_FORBIDDEN
    code = ErrorCode.FORBIDDEN


class NotFoundError(AppError):
    http_status = status.HTTP_404_NOT_FOUND
    code = ErrorCode.NOT_FOUND


class ConflictError(AppError):
    http_status = status.HTTP_409_CONFLICT
    code = ErrorCode.CONFLICT


class PayloadTooLargeError(AppError):
    http_status = status.HTTP_413_CONTENT_TOO_LARGE
    code = ErrorCode.PAYLOAD_TOO_LARGE


class UpstreamError(AppError):
    """An external service (e.g. image storage) failed."""

    http_status = status.HTTP_502_BAD_GATEWAY


def register_exception_handlers(app: FastAPI) -> None:
    @app.exception_handler(AppError)
    async def handle_app_error(request: Request, exc: AppError) -> JSONResponse:
        if exc.http_status >= status.HTTP_500_INTERNAL_SERVER_ERROR:
            logger.error("app_error", code=exc.code, message=exc.message, exc_info=exc.__cause__ or exc)
        return JSONResponse(
            status_code=exc.http_status,
            content={"code": exc.code, "message": exc.message, "details": exc.details},
            headers=exc.headers,
        )

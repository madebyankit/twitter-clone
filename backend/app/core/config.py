"""All configuration, read from environment variables (and backend/.env). Add new settings here first."""

from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    database_url: str
    cors_origins: str = "http://localhost:5173,http://127.0.0.1:5173"
    secret_key: str
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 30

    # Image storage: Cloudinary when all three are set, otherwise files on local disk.
    cloud_name: str | None = None
    cloudinary_key: str | None = None
    cloudinary_api_secret: str | None = None
    upload_dir: Path = Path("uploads")
    # Public origin of this API, used to build URLs for locally stored uploads.
    public_base_url: str = "http://localhost:8000"

    # Console-friendly logs locally; set LOG_JSON=true for one JSON object per line.
    log_json: bool = False

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

    @property
    def cors_origin_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]

    @property
    def cloudinary_enabled(self) -> bool:
        return bool(self.cloud_name and self.cloudinary_key and self.cloudinary_api_secret)


settings = Settings()

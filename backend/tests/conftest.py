"""API test fixtures: a throwaway Postgres container, a TestClient, and helpers to create users and chats.

Tests talk to the app only over HTTP (plus raw SQL for data the API cannot create yet, such as chats),
so they keep working while the code behind the routes is restructured.
"""

import os
from collections.abc import Callable, Iterator
from pathlib import Path

import pytest
from alembic import command
from alembic.config import Config
from fastapi.testclient import TestClient
from sqlalchemy import Engine, create_engine, text
from testcontainers.community.postgres import PostgresContainer

POSTGRES_IMAGE = "postgres:17-alpine"
TABLES = "messages, chats, comments, likes, follows, posts, users"
BACKEND_DIR = Path(__file__).resolve().parents[1]


@pytest.fixture(scope="session")
def database_url(tmp_path_factory: pytest.TempPathFactory) -> Iterator[str]:
    with PostgresContainer(POSTGRES_IMAGE, driver="psycopg") as postgres:
        url = postgres.get_connection_url()
        # Must be set before the app is imported: settings are read at import time.
        # Environment variables win over backend/.env, so a developer's real keys are never used here.
        os.environ.update(
            DATABASE_URL=url,
            SECRET_KEY="test-secret-key-that-is-at-least-32-bytes",
            CLOUD_NAME="",
            CLOUDINARY_KEY="",
            CLOUDINARY_API_SECRET="",
            UPLOAD_DIR=str(tmp_path_factory.mktemp("uploads")),
        )
        yield url


@pytest.fixture(scope="session")
def app(database_url: str):
    from app.web import app

    # Build the schema with the real migrations, so the tests also prove they work.
    alembic_config = Config(str(BACKEND_DIR / "alembic.ini"))
    alembic_config.attributes["configure_logger"] = False
    command.upgrade(alembic_config, "head")
    return app


@pytest.fixture(scope="session")
def engine(database_url: str, app) -> Iterator[Engine]:
    engine = create_engine(database_url)
    yield engine
    engine.dispose()


@pytest.fixture(autouse=True)
def clean_tables(engine: Engine) -> Iterator[None]:
    yield
    with engine.begin() as conn:
        conn.execute(text(f"TRUNCATE {TABLES} RESTART IDENTITY CASCADE"))


@pytest.fixture
def client(app) -> Iterator[TestClient]:
    with TestClient(app) as client:
        yield client


@pytest.fixture
def register(client: TestClient) -> Callable[..., dict]:
    """Create a user through the API, log in, and return {"id", "username", "headers"}."""

    def _register(username: str, name: str | None = None, password: str = "password123") -> dict:
        response = client.post(
            "/auth/new",
            json={
                "name": name or username.title(),
                "username": username,
                "email": f"{username}@example.com",
                "password": password,
            },
        )
        assert response.status_code == 201, response.text
        token = client.post("/auth/token", data={"username": username, "password": password}).json()["access_token"]
        headers = {"Authorization": f"Bearer {token}"}
        profile = client.get("/user/profile", params={"q": username}, headers=headers).json()
        return {"id": profile["base_data"]["id"], "username": username, "headers": headers}

    return _register


@pytest.fixture
def create_chat(engine: Engine) -> Callable[[int, int], int]:
    """Insert a chat directly (the API has no endpoint to start one) and return its id."""

    def _create_chat(user_1: int, user_2: int) -> int:
        with engine.begin() as conn:
            return conn.execute(
                text("INSERT INTO chats (user_1, user_2) VALUES (:a, :b) RETURNING id"), {"a": user_1, "b": user_2}
            ).scalar_one()

    return _create_chat

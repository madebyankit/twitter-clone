from collections.abc import Generator  # for yield instead of return

from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker

from app.config import settings

# engine talks to db
engine = create_engine(
    settings.database_url,
    connect_args=(
        {"check_same_thread": False}
        if settings.database_url.startswith("sqlite")
        else {}
    ),
)

# sessionlocal returns a fresh session when called
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


# Parent class for every ORM model
class Base(DeclarativeBase):
    pass


# yield db session
def get_db() -> Generator[Session, None, None]:
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

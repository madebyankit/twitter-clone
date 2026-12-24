from pydantic import BaseModel


class UserIdsRequest(BaseModel):
    ids: list[int] | None = None

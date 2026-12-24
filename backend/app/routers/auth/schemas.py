from pydantic import BaseModel, EmailStr, Field

# Usernames appear in URLs (/profile/<username>), so only URL-safe characters are allowed.
USERNAME_PATTERN = r"^[A-Za-z0-9_]{1,30}$"


class RegisterRequest(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    username: str = Field(pattern=USERNAME_PATTERN, description="1-30 letters, digits or underscores")
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)

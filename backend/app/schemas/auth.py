from pydantic import BaseModel

class UserCreate(BaseModel):
    name: str | None = None
    email: str
    password: str

class UserResponse(BaseModel):
    id: int
    name: str | None
    email: str

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    user_id: int | None = None
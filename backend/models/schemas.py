from pydantic import BaseModel
from typing import Optional

class UserBase(BaseModel):
    email: str
    name: str
    role: str

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None
    role: Optional[str] = None

class CandidateBase(BaseModel):
    party: str
    constituency: str
    education: str
    assets: str
    criminal_records: int
    verified: bool

class CandidateResponse(CandidateBase):
    id: int
    user_id: int
    name: str

    class Config:
        from_attributes = True

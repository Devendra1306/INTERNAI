from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime


class UserBase(BaseModel):
    email: EmailStr
    full_name: str
    college: Optional[str] = None
    degree: Optional[str] = None
    graduation_year: Optional[int] = None


class UserCreate(UserBase):
    password: str


class UserInDB(UserBase):
    id: str
    hashed_password: str
    role: str = "student"
    created_at: datetime
    is_active: bool = True


class UserResponse(UserBase):
    id: str
    role: str = "student"
    created_at: datetime
    is_active: bool = True

    class Config:
        from_attributes = True

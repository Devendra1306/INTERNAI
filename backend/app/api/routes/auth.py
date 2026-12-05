from datetime import datetime
from fastapi import APIRouter, HTTPException, status, Depends
from app.schemas.auth import RegisterRequest, LoginRequest, TokenResponse
from app.core.security import create_access_token, get_password_hash, verify_password, get_current_user
from app.database.session import get_database
from bson import ObjectId

router = APIRouter(prefix="/api/auth", tags=["auth"])


def serialize_user(user: dict) -> dict:
    user = dict(user)
    user["id"] = str(user.get("_id", ""))
    user.pop("_id", None)
    user.pop("hashed_password", None)
    return user


@router.post("/register", response_model=TokenResponse)
async def register(data: RegisterRequest):
    db = get_database()
    existing = await db.users.find_one({"email": data.email})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    hashed = get_password_hash(data.password)
    user_doc = {
        "email": data.email,
        "full_name": data.full_name,
        "college": data.college,
        "degree": data.degree,
        "graduation_year": data.graduation_year,
        "hashed_password": hashed,
        "role": "student",
        "is_active": True,
        "created_at": datetime.utcnow(),
    }
    result = await db.users.insert_one(user_doc)
    user_doc["_id"] = result.inserted_id

    token = create_access_token({"sub": str(result.inserted_id)})
    return TokenResponse(access_token=token, token_type="bearer", user=serialize_user(user_doc))


@router.post("/login", response_model=TokenResponse)
async def login(data: LoginRequest):
    db = get_database()
    user = await db.users.find_one({"email": data.email})
    if not user or not verify_password(data.password, user.get("hashed_password", "")):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    token = create_access_token({"sub": str(user["_id"])})
    return TokenResponse(access_token=token, token_type="bearer", user=serialize_user(user))


@router.get("/me")
async def me(current_user: dict = Depends(get_current_user)):
    return serialize_user(current_user)

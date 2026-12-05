import uuid
from typing import Optional, List
from datetime import datetime
from fastapi import APIRouter, Depends
from pydantic import BaseModel
from app.core.security import get_current_user
from app.database.session import get_database
from app.services import gemini_service

router = APIRouter(prefix="/api/assistant", tags=["assistant"])


class ChatMessage(BaseModel):
    content: Optional[str] = None
    message: Optional[str] = None
    session_id: Optional[str] = None


class NewSessionRequest(BaseModel):
    title: Optional[str] = None


def serialize(doc: dict) -> dict:
    doc = dict(doc)
    doc["id"] = str(doc.get("_id", ""))
    doc.pop("_id", None)
    for k, v in doc.items():
        if isinstance(v, datetime):
            doc[k] = v.isoformat()
    return doc


@router.post("/chat")
async def chat(data: ChatMessage, current_user: dict = Depends(get_current_user)):
    db = get_database()
    session_id = data.session_id or str(uuid.uuid4())
    user_text = data.message or data.content or ""
    
    # Get chat history
    history = await db.chat_messages.find(
        {"user_id": current_user["id"], "session_id": session_id}
    ).sort("created_at", 1).to_list(50)
    
    messages = [{"role": m["role"], "content": m["content"]} for m in history]
    messages.append({"role": "user", "content": user_text})
    
    # Get student context
    profile = await db.profiles.find_one({"user_id": current_user["id"]})
    if not profile:
        profile = await db.student_profiles.find_one({"user_id": current_user["id"]})
    profile = profile or {}
    
    response = await gemini_service.career_chat(messages, profile)
    
    # Save user message
    await db.chat_messages.insert_one({
        "user_id": current_user["id"],
        "session_id": session_id,
        "role": "user",
        "content": user_text,
        "created_at": datetime.utcnow(),
    })
    # Save assistant message
    await db.chat_messages.insert_one({
        "user_id": current_user["id"],
        "session_id": session_id,
        "role": "assistant",
        "content": response,
        "created_at": datetime.utcnow(),
    })
    
    return {"session_id": session_id, "response": response}


@router.get("/history")
async def get_history(
    session_id: Optional[str] = None,
    current_user: dict = Depends(get_current_user)
):
    db = get_database()
    query = {"user_id": current_user["id"]}
    if session_id:
        query["session_id"] = session_id
    messages = await db.chat_messages.find(query).sort("created_at", -1).limit(100).to_list(100)
    return [serialize(m) for m in messages]


@router.post("/new-session")
async def new_session(data: NewSessionRequest, current_user: dict = Depends(get_current_user)):
    session_id = str(uuid.uuid4())
    db = get_database()
    await db.chat_sessions.insert_one({
        "user_id": current_user["id"],
        "session_id": session_id,
        "title": data.title or "New Chat",
        "created_at": datetime.utcnow(),
    })
    return {"session_id": session_id}

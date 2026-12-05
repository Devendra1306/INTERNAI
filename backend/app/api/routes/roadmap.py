import uuid
from typing import Optional, List
from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from app.core.security import get_current_user
from app.database.session import get_database
from app.services import gemini_service

router = APIRouter(prefix="/api/roadmap", tags=["roadmap"])


class GenerateRoadmapRequest(BaseModel):
    target_role: str
    current_skills: Optional[List[str]] = []


class UpdateRoadmapItem(BaseModel):
    status: Optional[str] = None
    notes: Optional[str] = None


def serialize(doc: dict) -> dict:
    doc = dict(doc)
    doc["id"] = str(doc.get("_id", ""))
    doc.pop("_id", None)
    for k, v in doc.items():
        if isinstance(v, datetime):
            doc[k] = v.isoformat()
    return doc


@router.get("/")
@router.get("")
async def get_roadmap(current_user: dict = Depends(get_current_user)):
    db = get_database()
    roadmap = await db.roadmaps.find_one({"user_id": current_user["id"]}, sort=[("created_at", -1)])
    if not roadmap:
        return {"items": [], "target_role": None}
    return serialize(roadmap)


@router.post("/generate")
async def generate_roadmap(data: GenerateRoadmapRequest, current_user: dict = Depends(get_current_user)):
    db = get_database()
    profile = await db.profiles.find_one({"user_id": current_user["id"]})
    if not profile:
        profile = await db.student_profiles.find_one({"user_id": current_user["id"]})
    profile = profile or {}
    if data.current_skills:
        profile["skills"] = [{"name": s} for s in data.current_skills]
    
    items = await gemini_service.generate_roadmap(profile, data.target_role)
    # Add IDs to items
    for item in items:
        item["id"] = str(uuid.uuid4())
        item.setdefault("status", "not_started")
    
    roadmap_doc = {
        "user_id": current_user["id"],
        "target_role": data.target_role,
        "items": items,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow(),
    }
    result = await db.roadmaps.insert_one(roadmap_doc)
    roadmap_doc["_id"] = result.inserted_id
    return serialize(roadmap_doc)


@router.put("/items/{item_id}")
async def update_roadmap_item(item_id: str, data: UpdateRoadmapItem, current_user: dict = Depends(get_current_user)):
    db = get_database()
    roadmap = await db.roadmaps.find_one({"user_id": current_user["id"]}, sort=[("created_at", -1)])
    if not roadmap:
        raise HTTPException(status_code=404, detail="No roadmap found")
    
    items = roadmap.get("items", [])
    for item in items:
        if item.get("id") == item_id:
            if data.status:
                item["status"] = data.status
            if data.notes:
                item["notes"] = data.notes
            break
    
    await db.roadmaps.update_one(
        {"_id": roadmap["_id"]},
        {"$set": {"items": items, "updated_at": datetime.utcnow()}}
    )
    return {"updated": True, "item_id": item_id}

from typing import Optional
from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from app.core.security import get_current_user
from app.database.session import get_database
from bson import ObjectId

router = APIRouter(prefix="/api/applications", tags=["applications"])


class ApplicationCreate(BaseModel):
    internship_id: str
    status: str = "applied"
    notes: Optional[str] = None
    apply_url: Optional[str] = None


class ApplicationUpdate(BaseModel):
    status: Optional[str] = None
    notes: Optional[str] = None
    applied_at: Optional[str] = None
    interview_date: Optional[str] = None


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
async def list_applications(
    status: Optional[str] = None,
    current_user: dict = Depends(get_current_user)
):
    db = get_database()
    query = {"user_id": current_user["id"]}
    if status:
        query["status"] = status
    items = await db.applications.find(query).sort("created_at", -1).to_list(100)
    return [serialize(i) for i in items]


@router.post("/")
@router.post("")
async def create_application(data: ApplicationCreate, current_user: dict = Depends(get_current_user)):
    db = get_database()
    existing = await db.applications.find_one({"user_id": current_user["id"], "internship_id": data.internship_id})
    if existing:
        raise HTTPException(status_code=400, detail="Already applied to this internship")
    doc = {
        **data.model_dump(),
        "user_id": current_user["id"],
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow(),
    }
    result = await db.applications.insert_one(doc)
    doc["_id"] = result.inserted_id
    return serialize(doc)


@router.put("/{id}")
async def update_application(id: str, data: ApplicationUpdate, current_user: dict = Depends(get_current_user)):
    db = get_database()
    update = {k: v for k, v in data.model_dump().items() if v is not None}
    update["updated_at"] = datetime.utcnow()
    result = await db.applications.update_one(
        {"_id": ObjectId(id), "user_id": current_user["id"]},
        {"$set": update}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Application not found")
    updated = await db.applications.find_one({"_id": ObjectId(id)})
    return serialize(updated)


@router.delete("/{id}")
async def delete_application(id: str, current_user: dict = Depends(get_current_user)):
    db = get_database()
    result = await db.applications.delete_one({"_id": ObjectId(id), "user_id": current_user["id"]})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Application not found")
    return {"deleted": True}

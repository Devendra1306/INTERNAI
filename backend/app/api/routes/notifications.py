from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException
from app.core.security import get_current_user
from app.database.session import get_database
from bson import ObjectId

router = APIRouter(prefix="/api/notifications", tags=["notifications"])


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
async def list_notifications(current_user: dict = Depends(get_current_user)):
    db = get_database()
    items = await db.notifications.find(
        {"user_id": current_user["id"]}
    ).sort([("is_read", 1), ("created_at", -1)]).limit(50).to_list(50)
    return [serialize(i) for i in items]


@router.put("/read-all")
async def mark_all_read(current_user: dict = Depends(get_current_user)):
    db = get_database()
    await db.notifications.update_many(
        {"user_id": current_user["id"], "is_read": False},
        {"$set": {"is_read": True, "read_at": datetime.utcnow()}}
    )
    return {"updated": True}


@router.put("/{id}/read")
async def mark_read(id: str, current_user: dict = Depends(get_current_user)):
    db = get_database()
    result = await db.notifications.update_one(
        {"_id": ObjectId(id), "user_id": current_user["id"]},
        {"$set": {"is_read": True, "read_at": datetime.utcnow()}}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Notification not found")
    return {"updated": True}

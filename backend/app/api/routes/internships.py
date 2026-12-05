from typing import Optional, List
from fastapi import APIRouter, Depends, Query, HTTPException
from app.core.security import get_current_user, get_current_user_optional
from app.database.session import get_database
from bson import ObjectId
from datetime import datetime

router = APIRouter(prefix="/api/internships", tags=["internships"])


def serialize_internship(doc: dict) -> dict:
    doc = dict(doc)
    doc["id"] = str(doc.get("_id", ""))
    doc.pop("_id", None)
    for k, v in doc.items():
        if isinstance(v, datetime):
            doc[k] = v.isoformat()
    return doc


@router.get("/")
@router.get("")
async def list_internships(
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    location: Optional[str] = None,
    remote: Optional[bool] = None,
    company: Optional[str] = None,
    employment_type: Optional[str] = None,
    min_salary: Optional[float] = None,
    skills: Optional[str] = None,
    q: Optional[str] = None,
    current_user: Optional[dict] = Depends(get_current_user_optional),
):
    db = get_database()
    query: dict = {"status": "active"}

    if location:
        query["location"] = {"$regex": location, "$options": "i"}
    if remote is not None:
        query["is_remote"] = remote
    if company:
        query["company"] = {"$regex": company, "$options": "i"}
    if employment_type:
        query["employment_type"] = {"$regex": employment_type, "$options": "i"}
    if min_salary:
        query["salary_min"] = {"$gte": min_salary}
    if skills:
        skill_list = [s.strip() for s in skills.split(",")]
        query["skills"] = {"$in": skill_list}
    if q:
        query["$or"] = [
            {"title": {"$regex": q, "$options": "i"}},
            {"company": {"$regex": q, "$options": "i"}},
            {"description": {"$regex": q, "$options": "i"}},
        ]

    skip = (page - 1) * limit
    total = await db.internships.count_documents(query)
    items = await db.internships.find(query).skip(skip).limit(limit).to_list(limit)
    return {
        "total": total,
        "page": page,
        "limit": limit,
        "items": [serialize_internship(i) for i in items],
    }


@router.get("/search")
async def search_internships(
    q: str = Query(..., min_length=1),
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    current_user: Optional[dict] = Depends(get_current_user_optional),
):
    db = get_database()
    query = {
        "status": "active",
        "$or": [
            {"title": {"$regex": q, "$options": "i"}},
            {"company": {"$regex": q, "$options": "i"}},
            {"description": {"$regex": q, "$options": "i"}},
        ],
    }
    skip = (page - 1) * limit
    total = await db.internships.count_documents(query)
    items = await db.internships.find(query).skip(skip).limit(limit).to_list(limit)
    return {"total": total, "page": page, "limit": limit, "items": [serialize_internship(i) for i in items]}


@router.get("/{id}")
async def get_internship(id: str, current_user: Optional[dict] = Depends(get_current_user_optional)):
    db = get_database()
    try:
        internship = await db.internships.find_one({"_id": ObjectId(id)})
    except Exception:
        raise HTTPException(status_code=404, detail="Internship not found")
    if not internship:
        raise HTTPException(status_code=404, detail="Internship not found")
    return serialize_internship(internship)


@router.post("/{id}/save")
async def save_internship(id: str, current_user: dict = Depends(get_current_user)):
    db = get_database()
    existing = await db.saved_internships.find_one({"user_id": current_user["id"], "internship_id": id})
    if existing:
        return {"message": "Already saved"}
    await db.saved_internships.insert_one({
        "user_id": current_user["id"],
        "internship_id": id,
        "saved_at": datetime.utcnow(),
    })
    return {"message": "Saved"}


@router.delete("/{id}/save")
async def unsave_internship(id: str, current_user: dict = Depends(get_current_user)):
    db = get_database()
    await db.saved_internships.delete_one({"user_id": current_user["id"], "internship_id": id})
    return {"message": "Unsaved"}

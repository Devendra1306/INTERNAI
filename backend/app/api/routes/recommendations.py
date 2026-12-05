from fastapi import APIRouter, Depends, HTTPException
from app.core.security import get_current_user
from app.database.session import get_database
from app.services import recommendation_service, gemini_service
from bson import ObjectId
from datetime import datetime

router = APIRouter(prefix="/api/recommendations", tags=["recommendations"])


def serialize(doc: dict) -> dict:
    doc = dict(doc)
    doc["id"] = str(doc.get("_id", ""))
    doc.pop("_id", None)
    if "total_score" in doc and "score" not in doc:
        doc["score"] = doc["total_score"]
    elif "score" in doc and "total_score" not in doc:
        doc["total_score"] = doc["score"]
    if "internship" in doc and isinstance(doc["internship"], dict):
        internship = dict(doc["internship"])
        if "_id" in internship:
            internship["id"] = str(internship["_id"])
            internship.pop("_id", None)
        doc["internship"] = internship
    return doc


@router.get("/")
async def get_recommendations(current_user: dict = Depends(get_current_user)):
    db = get_database()
    cached = await db.recommendations.find({"user_id": current_user["id"]}).sort("total_score", -1).limit(20).to_list(20)
    if not cached:
        return []
    
    # Enrich with internship data
    results = []
    for rec in cached:
        internship_id = rec.get("internship_id")
        try:
            internship = await db.internships.find_one({"_id": ObjectId(internship_id)})
        except Exception:
            internship = None
        rec_dict = serialize(rec)
        if internship:
            internship_dict = dict(internship)
            internship_dict["id"] = str(internship_dict.get("_id", ""))
            internship_dict.pop("_id", None)
            rec_dict["internship"] = internship_dict
        results.append(rec_dict)
    return results


@router.post("/generate")
async def generate_recommendations(current_user: dict = Depends(get_current_user)):
    db = get_database()
    results = await recommendation_service.generate_recommendations(db, current_user["id"])
    return [serialize(r) for r in results]


@router.get("/{internship_id}")
async def get_recommendation_detail(internship_id: str, current_user: dict = Depends(get_current_user)):
    db = get_database()
    rec = await db.recommendations.find_one({"user_id": current_user["id"], "internship_id": internship_id})
    
    try:
        internship = await db.internships.find_one({"_id": ObjectId(internship_id)})
    except Exception:
        internship = None
    
    if not internship:
        raise HTTPException(status_code=404, detail="Internship not found")
    
    profile = await db.profiles.find_one({"user_id": current_user["id"]}) or {}
    match_score = rec.get("total_score", 0) if rec else 0
    
    explanation = await gemini_service.explain_recommendation(profile, dict(internship), match_score)
    
    internship_dict = dict(internship)
    internship_dict["id"] = str(internship_dict.pop("_id"))
    
    return {
        "internship": internship_dict,
        "match_score": match_score,
        "explanation": explanation,
        "details": serialize(rec) if rec else {},
    }

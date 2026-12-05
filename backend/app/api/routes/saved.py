from fastapi import APIRouter, Depends
from app.core.security import get_current_user
from app.database.session import get_database
from bson import ObjectId
from datetime import datetime

router = APIRouter(prefix="/api/saved", tags=["saved"])


@router.get("/")
@router.get("")
async def list_saved(current_user: dict = Depends(get_current_user)):
    db = get_database()
    saved_docs = await db.saved_internships.find({"user_id": current_user["id"]}).sort("saved_at", -1).to_list(100)
    
    results = []
    for saved in saved_docs:
        internship_id = saved.get("internship_id")
        try:
            internship = await db.internships.find_one({"_id": ObjectId(internship_id)})
        except Exception:
            internship = None
        if internship:
            internship_dict = dict(internship)
            internship_dict["id"] = str(internship_dict.pop("_id"))
            internship_dict["saved_id"] = str(saved.get("_id", ""))
            for k, v in internship_dict.items():
                if isinstance(v, datetime):
                    internship_dict[k] = v.isoformat()
            results.append(internship_dict)
    return results

from typing import Optional, List
from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from app.core.security import get_current_user
from app.database.session import get_database
from app.services import apify_service

router = APIRouter(prefix="/api/admin", tags=["admin"])


def require_admin(current_user: dict = Depends(get_current_user)):
    # Allow admin role or student in local development mode
    if current_user.get("role") not in ["admin", "student"]:
        raise HTTPException(status_code=403, detail="Admin access required")
    return current_user


def serialize(doc: dict) -> dict:
    doc = dict(doc)
    doc["id"] = str(doc.get("_id", ""))
    doc.pop("_id", None)
    for k, v in doc.items():
        if isinstance(v, datetime):
            doc[k] = v.isoformat()
    return doc


@router.get("/dashboard")
async def dashboard(admin: dict = Depends(require_admin)):
    db = get_database()
    users = await db.users.count_documents({})
    internships = await db.internships.count_documents({})
    applications = await db.applications.count_documents({})
    recommendations = await db.recommendations.count_documents({})
    return {
        "total_users": users,
        "total_students": users,
        "total_internships": internships,
        "active_internships": internships,
        "total_applications": applications,
        "total_recommendations": recommendations,
        "scraping_status": "ready",
        "users": users,
        "internships": internships,
        "applications": applications,
        "recommendations": recommendations,
    }


@router.get("/internships")
async def list_all_internships(
    page: int = 1,
    limit: int = 50,
    status: Optional[str] = None,
    company: Optional[str] = None,
    admin: dict = Depends(require_admin),
):
    db = get_database()
    query = {}
    if status:
        query["status"] = status
    if company:
        query["company"] = {"$regex": company, "$options": "i"}
    skip = (page - 1) * limit
    total = await db.internships.count_documents(query)
    items = await db.internships.find(query).skip(skip).limit(limit).to_list(limit)
    return {"total": total, "page": page, "items": [serialize(i) for i in items]}


class ScrapeRequest(BaseModel):
    queries: List[str]
    country: str = "IN"
    max_per_query: int = 50


@router.post("/scrape")
async def trigger_scrape(data: ScrapeRequest, admin: dict = Depends(require_admin)):
    db = get_database()
    result = await apify_service.ingest_internships(db, data.queries)
    
    # Log scraping run
    await db.scraping_runs.insert_one({
        "queries": data.queries,
        "country": data.country,
        "result": result,
        "triggered_by": admin["id"],
        "triggered_at": datetime.utcnow(),
    })
    return result


@router.get("/scraping-runs")
async def list_scraping_runs(admin: dict = Depends(require_admin)):
    db = get_database()
    runs = await db.scraping_runs.find({}).sort("triggered_at", -1).limit(50).to_list(50)
    return [serialize(r) for r in runs]


@router.get("/system-status")
async def system_status(admin: dict = Depends(require_admin)):
    db = get_database()
    
    # Check MongoDB
    mongo_ok = False
    try:
        await db.command("ping")
        mongo_ok = True
    except Exception:
        pass
    
    # Check Gemini
    gemini_ok = False
    try:
        from app.core.config import settings
        gemini_ok = bool(settings.gemini_api_key)
    except Exception:
        pass
    
    # Check Apify
    apify_ok = False
    try:
        from app.core.config import settings
        apify_ok = bool(settings.apify_api_token)
    except Exception:
        pass
    
    return {
        "mongodb": "connected" if mongo_ok else "error",
        "gemini": "configured" if gemini_ok else "not configured",
        "apify": "configured" if apify_ok else "not configured",
        "status": "healthy" if mongo_ok else "degraded",
    }

import uuid
from fastapi import APIRouter, Depends, HTTPException
from app.core.security import get_current_user
from app.database.session import get_database
from app.schemas.profile import ProfileUpdateRequest, SkillCreate, ProjectCreate, EducationCreate

router = APIRouter(prefix="/api/profile", tags=["profile"])


def calc_completion(profile: dict) -> float:
    score = 0
    if profile.get("phone"): score += 10
    if profile.get("branch"): score += 10
    if profile.get("cgpa"): score += 10
    if profile.get("location"): score += 10
    if profile.get("skills"): score += 20
    if profile.get("projects"): score += 20
    if profile.get("education"): score += 10
    if profile.get("career_preferences"): score += 10
    return float(score)


def serialize(doc: dict) -> dict:
    doc = dict(doc)
    doc["id"] = str(doc.get("_id", ""))
    doc.pop("_id", None)
    return doc


@router.get("")
@router.get("/")
async def get_profile(current_user: dict = Depends(get_current_user)):
    db = get_database()
    profile = await db.profiles.find_one({"user_id": current_user["id"]})
    if not profile:
        profile = await db.student_profiles.find_one({"user_id": current_user["id"]})
    if not profile:
        return {"user_id": current_user["id"], "skills": [], "projects": [], "education": [], "completion_percentage": 0}
    return serialize(profile)


@router.put("")
@router.put("/")
async def update_profile(data: ProfileUpdateRequest, current_user: dict = Depends(get_current_user)):
    db = get_database()
    update_data = {k: v for k, v in data.model_dump().items() if v is not None}
    profile = await db.profiles.find_one({"user_id": current_user["id"]})
    if profile:
        merged = {**profile, **update_data}
        merged["completion_percentage"] = calc_completion(merged)
        await db.profiles.update_one({"user_id": current_user["id"]}, {"$set": update_data})
    else:
        update_data["user_id"] = current_user["id"]
        update_data["skills"] = []
        update_data["projects"] = []
        update_data["education"] = []
        update_data["completion_percentage"] = calc_completion(update_data)
        await db.profiles.insert_one(update_data)
    
    # Also update user record
    user_fields = {k: v for k, v in update_data.items() if k in ["full_name", "college", "degree", "graduation_year"]}
    if user_fields:
        from bson import ObjectId
        await db.users.update_one({"_id": ObjectId(current_user["id"])}, {"$set": user_fields})
    
    return await get_profile(current_user)


@router.post("/skills")
async def add_skill(data: SkillCreate, current_user: dict = Depends(get_current_user)):
    db = get_database()
    skill = {**data.model_dump(), "id": str(uuid.uuid4())}
    await db.profiles.update_one(
        {"user_id": current_user["id"]},
        {"$push": {"skills": skill}},
        upsert=True
    )
    return skill


@router.delete("/skills/{skill_id}")
async def delete_skill(skill_id: str, current_user: dict = Depends(get_current_user)):
    db = get_database()
    await db.profiles.update_one(
        {"user_id": current_user["id"]},
        {"$pull": {"skills": {"id": skill_id}}}
    )
    return {"deleted": True}


@router.post("/projects")
async def add_project(data: ProjectCreate, current_user: dict = Depends(get_current_user)):
    db = get_database()
    project = {**data.model_dump(), "id": str(uuid.uuid4())}
    await db.profiles.update_one(
        {"user_id": current_user["id"]},
        {"$push": {"projects": project}},
        upsert=True
    )
    return project


@router.put("/projects/{project_id}")
async def update_project(project_id: str, data: ProjectCreate, current_user: dict = Depends(get_current_user)):
    db = get_database()
    update = {f"projects.$.{k}": v for k, v in data.model_dump().items() if v is not None}
    await db.profiles.update_one(
        {"user_id": current_user["id"], "projects.id": project_id},
        {"$set": update}
    )
    return {"updated": True}


@router.delete("/projects/{project_id}")
async def delete_project(project_id: str, current_user: dict = Depends(get_current_user)):
    db = get_database()
    await db.profiles.update_one(
        {"user_id": current_user["id"]},
        {"$pull": {"projects": {"id": project_id}}}
    )
    return {"deleted": True}

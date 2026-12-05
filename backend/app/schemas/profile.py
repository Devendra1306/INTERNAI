from pydantic import BaseModel
from typing import Optional, List


class SkillCreate(BaseModel):
    name: str
    category: Optional[str] = None
    proficiency: Optional[str] = "beginner"


class ProjectCreate(BaseModel):
    title: str
    description: Optional[str] = None
    technologies: List[str] = []
    github_url: Optional[str] = None
    live_url: Optional[str] = None
    duration: Optional[str] = None


class EducationCreate(BaseModel):
    institution: str
    degree: Optional[str] = None
    field: Optional[str] = None
    start_year: Optional[int] = None
    end_year: Optional[int] = None
    cgpa: Optional[float] = None


class ProfileUpdateRequest(BaseModel):
    phone: Optional[str] = None
    photo_url: Optional[str] = None
    branch: Optional[str] = None
    cgpa: Optional[float] = None
    location: Optional[str] = None
    full_name: Optional[str] = None
    college: Optional[str] = None
    degree: Optional[str] = None
    graduation_year: Optional[int] = None
    career_preferences: Optional[dict] = None

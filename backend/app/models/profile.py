from pydantic import BaseModel
from typing import Optional, List


class Skill(BaseModel):
    id: Optional[str] = None
    name: str
    category: Optional[str] = None
    proficiency: Optional[str] = "beginner"


class Project(BaseModel):
    id: Optional[str] = None
    title: str
    description: Optional[str] = None
    technologies: List[str] = []
    github_url: Optional[str] = None
    live_url: Optional[str] = None
    duration: Optional[str] = None


class Education(BaseModel):
    id: Optional[str] = None
    institution: str
    degree: Optional[str] = None
    field: Optional[str] = None
    start_year: Optional[int] = None
    end_year: Optional[int] = None
    cgpa: Optional[float] = None


class CareerPreferences(BaseModel):
    desired_roles: List[str] = []
    industries: List[str] = []
    preferred_location: Optional[str] = None
    remote_pref: Optional[str] = "any"
    min_stipend: Optional[float] = None
    duration: Optional[str] = None


class StudentProfile(BaseModel):
    user_id: str
    phone: Optional[str] = None
    photo_url: Optional[str] = None
    branch: Optional[str] = None
    cgpa: Optional[float] = None
    location: Optional[str] = None
    skills: List[Skill] = []
    projects: List[Project] = []
    education: List[Education] = []
    career_preferences: Optional[CareerPreferences] = None
    completion_percentage: float = 0.0

    class Config:
        from_attributes = True

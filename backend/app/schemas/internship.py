from pydantic import BaseModel
from typing import Optional, List, Any


class InternshipResponse(BaseModel):
    id: str
    title: str
    company: str
    location: Optional[str] = None
    is_remote: bool = False
    description: Optional[str] = None
    skills: List[str] = []
    salary_min: Optional[float] = None
    salary_max: Optional[float] = None
    currency: Optional[str] = None
    employment_type: Optional[str] = None
    apply_url: Optional[str] = None
    source: Optional[str] = None
    status: str = "active"


class InternshipFilter(BaseModel):
    title: Optional[str] = None
    company: Optional[str] = None
    location: Optional[str] = None
    is_remote: Optional[bool] = None
    min_salary: Optional[float] = None
    skills: Optional[List[str]] = None
    employment_type: Optional[str] = None


class InternshipSearchParams(BaseModel):
    query: str
    page: int = 1
    limit: int = 20
    filters: Optional[InternshipFilter] = None

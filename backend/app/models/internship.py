from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime


class Internship(BaseModel):
    id: Optional[str] = None
    google_job_id: Optional[str] = None
    title: str
    company: str
    company_domain: Optional[str] = None
    location: Optional[str] = None
    is_remote: bool = False
    description: Optional[str] = None
    responsibilities: Optional[List[str]] = []
    qualifications: Optional[List[str]] = []
    benefits: Optional[List[str]] = []
    skills: List[str] = []
    salary_min: Optional[float] = None
    salary_max: Optional[float] = None
    currency: Optional[str] = "INR"
    salary_period: Optional[str] = None
    employment_type: Optional[str] = None
    posted_date: Optional[datetime] = None
    apply_url: Optional[str] = None
    job_url: Optional[str] = None
    source: Optional[str] = None
    country: Optional[str] = None
    search_query: Optional[str] = None
    scraped_at: Optional[datetime] = None
    status: str = "active"
    expires_at: Optional[datetime] = None
    created_at: datetime = None

    class Config:
        from_attributes = True

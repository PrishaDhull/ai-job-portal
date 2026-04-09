from pydantic import BaseModel
from typing import Optional

class UserCreate(BaseModel):
    email: str
    password: str
    role: str  # candidate / recruiter


class UserLogin(BaseModel):
    email: str
    password: str


class CandidateProfileCreate(BaseModel):
    name: str
    linkedin: str
    github: Optional[str] = None

    experience: str
    education: str

    phone: str
    email: str
    address: str

    skills: Optional[str] = None
    projects: Optional[str] = None
    certifications: Optional[str] = None


class CandidateProfileResponse(BaseModel):
    id: int
    user_id: int

    name: Optional[str] = None
    linkedin: Optional[str] = None
    github: Optional[str] = None

    experience: Optional[str] = None
    education: Optional[str] = None

    phone: Optional[str] = None
    email: Optional[str] = None
    address: Optional[str] = None

    skills: Optional[str] = None
    projects: Optional[str] = None
    certifications: Optional[str] = None
    resume_url: Optional[str] = None

    class Config:
        from_attributes = True


class RecruiterProfileCreate(BaseModel):
    recruiter_name: Optional[str] = None
    company_name: Optional[str] = None
    company_description: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    location: Optional[str] = None
    linkedin: Optional[str] = None
    github: Optional[str] = None
    job_title: Optional[str] = None
    education: Optional[str] = None
    resume_url: Optional[str] = None


class CandidateProfileUpdate(BaseModel):
    name: Optional[str] = None
    linkedin: Optional[str] = None
    github: Optional[str] = None

    experience: Optional[str] = None
    education: Optional[str] = None

    phone: Optional[str] = None
    email: Optional[str] = None
    address: Optional[str] = None

    skills: Optional[str] = None
    projects: Optional[str] = None
    certifications: Optional[str] = None


class RecruiterProfileResponse(BaseModel):
    id: int
    user_id: int
    recruiter_name: Optional[str] = None
    company_name: Optional[str] = None
    company_description: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    location: Optional[str] = None
    linkedin: Optional[str] = None
    github: Optional[str] = None
    job_title: Optional[str] = None
    education: Optional[str] = None
    resume_url: Optional[str] = None

    class Config:
        from_attributes = True
        populate_by_name = True


class JobCreate(BaseModel):
    title: str
    description: str
    location: Optional[str] = "Remote"
    min_experience: Optional[int] = 0


class JobResponse(BaseModel):
    id: int
    title: str
    description: str
    location: Optional[str] = "Remote"
    min_experience: Optional[int] = 0
    recruiter_id: int
    company_name: Optional[str] = None
    recruiter_name: Optional[str] = None

    class Config:
        from_attributes = True


class ApplicationResponse(BaseModel):
    id: int
    user_id: int
    job_id: int
    match_score: int | None

    class Config:
        from_attributes = True

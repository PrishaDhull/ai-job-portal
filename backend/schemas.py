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

    name: str
    linkedin: str
    github: Optional[str]

    experience: str
    education: str

    phone: str
    email: str
    address: str

    skills: Optional[str]
    projects: Optional[str]
    certifications: Optional[str]

    class Config:
        from_attributes = True


class RecruiterProfileCreate(BaseModel):
    name: str
    linkedin: str
    github: Optional[str] = None

    experience: str
    job_title: str
    company: str

    email: str

    education: Optional[str] = None
    phone: Optional[str] = None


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

    name: str
    linkedin: str
    github: Optional[str]

    experience: str
    job_title: str
    company: str

    email: str
    education: Optional[str]
    phone: Optional[str]

    class Config:
        from_attributes = True


class JobCreate(BaseModel):
    title: str
    description: str
    location: str
    min_experience: int


class JobResponse(BaseModel):
    id: int
    title: str
    description: str
    location: str
    min_experience: int
    recruiter_id: int

    class Config:
        from_attributes = True


class ApplicationResponse(BaseModel):
    id: int
    user_id: int
    job_id: int
    match_score: int | None

    class Config:
        from_attributes = True

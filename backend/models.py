from sqlalchemy import Column, Integer, String, ForeignKey, Text, Boolean, JSON
from sqlalchemy.orm import relationship
from database import Base


# -------------------------
# USERS TABLE
# -------------------------

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    password = Column(String, nullable=False)
    role = Column(String, nullable=False)

    is_profile_complete = Column(Boolean, default=False)

    # relationships
    candidate_profile = relationship("CandidateProfile", back_populates="user", uselist=False)
    recruiter_profile = relationship("RecruiterProfile", back_populates="user", uselist=False)


# -------------------------
# CANDIDATE PROFILE
# -------------------------

class CandidateProfile(Base):
    __tablename__ = "candidate_profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))

    name = Column(String)
    linkedin = Column(String)
    github = Column(String)  # NEW (optional)
    
    experience = Column(String)
    education = Column(String)

    skills = Column(Text)
    projects = Column(Text)
    certifications = Column(Text)

    phone = Column(String)
    email = Column(String)
    address = Column(String)

    resume_url = Column(String)
    resume_text = Column(Text)
    resume_embedding = Column(JSON, nullable=True)
    user = relationship("User", back_populates="candidate_profile")


# -------------------------
# RECRUITER PROFILE
# -------------------------

class RecruiterProfile(Base):
    __tablename__ = "recruiter_profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))

    recruiter_name = Column(String)
    company_name = Column(String)
    company_description = Column(Text)

    email = Column(String)
    phone = Column(String)
    location = Column(String)

    linkedin = Column(String)
    github = Column(String)

    job_title = Column(String)
    education = Column(String)

    resume_url = Column(String)

    user = relationship("User", back_populates="recruiter_profile")
# -------------------------
# JOBS TABLE
# -------------------------

class Job(Base):
    __tablename__ = "jobs"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String)
    description = Column(Text)

    location = Column(String)
    min_experience = Column(Integer)

    recruiter_id = Column(Integer, ForeignKey("users.id"))


# -------------------------
# APPLICATIONS TABLE
# -------------------------

class Application(Base):
    __tablename__ = "applications"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))
    job_id = Column(Integer, ForeignKey("jobs.id"))

    match_score = Column(Integer)
    status = Column(String, default="pending")

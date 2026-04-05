from fastapi import FastAPI, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session
from database import SessionLocal, engine, Base
import models
from models import User, Job, Application, CandidateProfile
import schemas
from schemas import UserCreate, UserLogin, JobCreate, JobResponse,CandidateProfileUpdate
from auth import hash_password, verify_password, create_access_token
from deps import get_current_user, get_db, require_complete_profile
import shutil
import os
from services.resume_parser import parse_resume
from services.job_matcher import compute_match_score
from services.job_matcher import model
from services.ats_scorer import calculate_ats_score
from services.advanced_ats_scorer import calculate_advanced_ats_score

app = FastAPI()

Base.metadata.create_all(bind=engine)


# Dependency to get DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.get("/")
def root():
    return {"message": "Backend running 🚀"}


# 🔐 SIGNUP
@app.post("/signup")
def signup(user: UserCreate, db: Session = Depends(get_db)):
    existing_user = db.query(models.User).filter(models.User.email == user.email).first()

    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    new_user = models.User(
        email=user.email,
        password=hash_password(user.password),
        role=user.role
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {"message": "User created successfully"}


# 🔐 LOGIN
@app.post("/login")
def login(user: UserLogin, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.email == user.email).first()

    if not db_user or not verify_password(user.password, db_user.password):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_access_token({"sub": db_user.email, "role": db_user.role})

    return {
        "access_token": token,
        "token_type": "bearer"
    }

# testing roles based access
@app.get("/protected")
def protected_route(current_user = Depends(get_current_user)):
    return {
        "message": "You are authenticated",
        "user": current_user.email,
        "role": current_user.role
    }

#1. Create Job (Recruiter only)
@app.post("/jobs")
def create_job(
    job: JobCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(require_complete_profile)
):
    if current_user.role != "recruiter":
        raise HTTPException(status_code=403, detail="Only recruiters can post jobs")

    new_job = models.Job(
        title=job.title,
        description=job.description,
        recruiter_id=current_user.id
    )

    db.add(new_job)
    db.commit()
    db.refresh(new_job)

    return {"message": "Job created successfully"}

#2. Get All Jobs (Public)
@app.get("/jobs", response_model=list[JobResponse])
def get_jobs(db: Session = Depends(get_db)):
    jobs = db.query(models.Job).all()
    return jobs

#3. Apply to Job (Candidate only)
@app.post("/apply/{job_id}")
def apply_to_job(
    job_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    # Check job exists
    job = db.query(Job).filter(Job.id == job_id).first()

    if not job:
        raise HTTPException(status_code=404, detail="Job not found")

    # Get candidate profile
    candidate_profile = db.query(CandidateProfile).filter(
        CandidateProfile.user_id == current_user.id
    ).first()

    if not candidate_profile:
        raise HTTPException(status_code=404, detail="Candidate profile not found")

    resume_text = candidate_profile.resume_text
    job_description = job.description

    # Compute AI match score
    match_score = compute_match_score(resume_text, job_description)

    # Create application
    application = Application(
        user_id=current_user.id,
        job_id=job_id,
        match_score=match_score
    )

    db.add(application)
    db.commit()
    db.refresh(application)

    return {
        "message": "Application submitted",
        "match_score": match_score
    }



@app.post("/candidate/profile", response_model=schemas.CandidateProfileResponse)
def create_candidate_profile(
    profile: schemas.CandidateProfileCreate,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):

    if current_user.role != "candidate":
        raise HTTPException(status_code=403, detail="Only candidates allowed")

    candidate_profile = models.CandidateProfile(
        user_id=current_user.id,
        name=profile.name,
        linkedin=profile.linkedin,
        github=profile.github,
        experience=profile.experience,
        education=profile.education,
        phone=profile.phone,
        email=profile.email,
        address=profile.address,
        skills=profile.skills,
        projects=profile.projects,
        certifications=profile.certifications
    )

    db.add(candidate_profile)
    user = db.query(models.User).filter(models.User.id == current_user.id).first()
    user.is_profile_complete = True

    db.commit()

    db.refresh(candidate_profile)

    return candidate_profile


@app.get("/recruiter/profile", response_model=schemas.RecruiterProfileResponse)
def get_recruiter_profile(
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):

    if current_user.role != "recruiter":
        raise HTTPException(status_code=403, detail="Only recruiters allowed")

    profile = db.query(models.RecruiterProfile).filter(
        models.RecruiterProfile.user_id == current_user.id
    ).first()

    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")

    return profile


@app.get("/candidate/profile", response_model=schemas.CandidateProfileResponse)
def get_candidate_profile(
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):

    if current_user.role != "candidate":
        raise HTTPException(status_code=403, detail="Only candidates allowed")

    profile = db.query(models.CandidateProfile).filter(
        models.CandidateProfile.user_id == current_user.id
    ).first()

    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")

    return profile





@app.post("/recruiter/profile", response_model=schemas.RecruiterProfileResponse)
def create_recruiter_profile(
    profile: schemas.RecruiterProfileCreate,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):

    if current_user.role != "recruiter":
        raise HTTPException(status_code=403, detail="Only recruiters allowed")
    
    existing_profile = db.query(CandidateProfile).filter(
        CandidateProfile.user_id == current_user.id
    ).first()

    if existing_profile:
        raise HTTPException(status_code=400, detail="Profile already exists")

    recruiter_profile = models.RecruiterProfile(
        user_id=current_user.id,
        name=profile.name,
        linkedin=profile.linkedin,
        github=profile.github,
        experience=profile.experience,
        job_title=profile.job_title,
        company=profile.company,
        email=profile.email,
        education=profile.education,
        phone=profile.phone
    )

    db.add(recruiter_profile)

    user = db.query(models.User).filter(models.User.id == current_user.id).first()
    user.is_profile_complete = True

    db.commit()
    db.refresh(recruiter_profile)

    return recruiter_profile

@app.put("/candidate/profile", response_model=schemas.CandidateProfileResponse)
def update_candidate_profile(
    data: CandidateProfileUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    profile = db.query(CandidateProfile).filter(
        CandidateProfile.user_id == current_user.id
    ).first()

    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")

    for key, value in data.dict(exclude_unset=True).items():
        setattr(profile, key, value)

    db.commit()
    db.refresh(profile)

    return profile




@app.post("/candidate/upload-resume")
def upload_resume(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):

    if current_user.role != "candidate":
        raise HTTPException(status_code=403, detail="Only candidates can upload resumes")

    file_path = f"resumes/{current_user.id}_{file.filename}"

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # parse resume
    parsed_data = parse_resume(file_path)


    profile = db.query(models.CandidateProfile).filter(
        models.CandidateProfile.user_id == current_user.id
    ).first()

    # create profile if it doesn't exist
    if not profile:
        profile = models.CandidateProfile(user_id=current_user.id)
        db.add(profile)
        db.commit()
        db.refresh(profile)

    profile.resume_url = file_path
    
    resume_text = parsed_data.get("text")

    profile.resume_text = resume_text

    # ✅ NEW PART — generate embedding
    if resume_text:
        embedding = model.encode(resume_text).tolist()
        profile.resume_embedding = embedding


    # STORE FIELDS
    if parsed_data["email"]:
        profile.email = parsed_data["email"]

    if parsed_data["phone"]:
        profile.phone = parsed_data["phone"]

    if parsed_data["linkedin"]:
        profile.linkedin = parsed_data["linkedin"]

    if parsed_data["github"]:
        profile.github = parsed_data["github"]

    if parsed_data["skills"]:
        profile.skills = ", ".join(parsed_data["skills"])

    db.commit()


    return {
        "message": "Resume uploaded and parsed successfully",
        "parsed_data": parsed_data
    }


@app.get("/jobs/{job_id}/candidates")
def get_job_candidates(
    job_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):

    # Only recruiters allowed
    if current_user.role != "recruiter":
        raise HTTPException(status_code=403, detail="Only recruiters can view candidates")

    applications = db.query(models.Application).filter(
        models.Application.job_id == job_id
    ).order_by(models.Application.match_score.desc()).all()

    result = []

    for app in applications:
        candidate_profile = db.query(models.CandidateProfile).filter(
            models.CandidateProfile.user_id == app.user_id
        ).first()

        result.append({
            "candidate_name": candidate_profile.name if candidate_profile else "Unknown",
            "email": candidate_profile.email if candidate_profile else None,
            "match_score": app.match_score
        })

    return result

@app.get("/candidate/ats-score")
def get_ats_score(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):

    if current_user.role != "candidate":
        raise HTTPException(status_code=403, detail="Only candidates allowed")

    profile = db.query(models.CandidateProfile).filter(
        models.CandidateProfile.user_id == current_user.id
    ).first()

    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")

    result = calculate_ats_score(profile)

    return result


@app.get("/candidate/ats-score/{job_id}")
def get_advanced_ats_score(
    job_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):

    if current_user.role != "candidate":
        raise HTTPException(status_code=403, detail="Only candidates allowed")

    profile = db.query(models.CandidateProfile).filter(
        models.CandidateProfile.user_id == current_user.id
    ).first()

    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")

    job = db.query(models.Job).filter(models.Job.id == job_id).first()

    if not job:
        raise HTTPException(status_code=404, detail="Job not found")

    result = calculate_advanced_ats_score(profile, job)

    return result
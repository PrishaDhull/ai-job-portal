from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import jwt
from sqlalchemy.orm import Session
from database import SessionLocal
import models
import os
from dotenv import load_dotenv

load_dotenv()

SECRET_KEY = os.getenv("SECRET_KEY")
ALGORITHM = "HS256"

security = HTTPBearer()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
):
    token = credentials.credentials  # 🔥 Extract token

    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email = payload.get("sub")
    except:
        raise HTTPException(status_code=401, detail="Invalid token")

    user = db.query(models.User).filter(models.User.email == email).first()

    if not user:
        raise HTTPException(status_code=401, detail="User not found")

    return user



from models import User

def require_complete_profile(
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user.role == "recruiter":
        profile = db.query(models.RecruiterProfile).filter(models.RecruiterProfile.user_id == current_user.id).first()
        if not profile or not profile.recruiter_name or not profile.company_name:
            raise HTTPException(status_code=403, detail="Complete your recruiter profile (Name & Company) before proceeding.")
    else:
        profile = db.query(models.CandidateProfile).filter(models.CandidateProfile.user_id == current_user.id).first()
        if not profile or not profile.name or not profile.resume_url:
            raise HTTPException(status_code=403, detail="Complete your profile and upload your resume before proceeding.")

    return current_user
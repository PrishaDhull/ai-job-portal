from pydantic import BaseModel

class UserCreate(BaseModel):
    email: str
    password: str
    role: str  # candidate / recruiter


class UserLogin(BaseModel):
    email: str
    password: str


class JobCreate(BaseModel):
    title: str
    description: str


class JobResponse(BaseModel):
    id: int
    title: str
    description: str

    class Config:
        from_attributes = True

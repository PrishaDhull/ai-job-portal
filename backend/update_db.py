from sqlalchemy import create_engine, text
import os
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")
engine = create_engine(DATABASE_URL)

def add_columns():
    with engine.connect() as conn:
        conn.execute(text("ALTER TABLE recruiter_profiles ADD COLUMN IF NOT EXISTS recruiter_name VARCHAR"))
        conn.execute(text("ALTER TABLE recruiter_profiles ADD COLUMN IF NOT EXISTS company_name VARCHAR"))
        conn.execute(text("ALTER TABLE recruiter_profiles ADD COLUMN IF NOT EXISTS company_description TEXT"))
        conn.commit()
    print("Database updated: New recruiter profile columns ensured.")

if __name__ == "__main__":
    add_columns()

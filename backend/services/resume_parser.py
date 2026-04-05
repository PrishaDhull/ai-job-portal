import re
from services.text_extractor import extract_resume_text
from services.skill_extractor import extract_skills


def extract_email(text):
    match = re.search(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}", text)
    return match.group(0) if match else None


def extract_phone(text):
    match = re.search(r"\+?\d[\d -]{8,12}\d", text)
    return match.group(0) if match else None


def extract_linkedin(text):
    match = re.search(r"https?://(www\.)?linkedin\.com/[^\s]+", text)
    return match.group(0) if match else None


def extract_github(text):
    match = re.search(r"https?://(www\.)?github\.com/[^\s]+", text)
    return match.group(0) if match else None


def parse_resume(file_path):

    text = extract_resume_text(file_path)

    email = extract_email(text)
    phone = extract_phone(text)
    linkedin = extract_linkedin(text)
    github = extract_github(text)
    skills = extract_skills(text)

    return {
        "text": text,
        "email": email,
        "phone": phone,
        "linkedin": linkedin,
        "github": github,
        "skills": skills
    }
def calculate_ats_score(profile):
    score = 0
    suggestions = []

    # 1. Skills
    if profile.skills:
        score += 30
    else:
        suggestions.append("Add relevant technical skills")

    # 2. Projects
    if profile.projects:
        score += 20
    else:
        suggestions.append("Add at least 1-2 projects")

    # 3. Experience
    if profile.experience:
        score += 20
    else:
        suggestions.append("Include work experience or internships")

    # 4. Resume length
    if profile.resume_text and len(profile.resume_text) > 300:
        score += 10
    else:
        suggestions.append("Resume is too short, add more details")

    # 5. Keywords check
    keywords = ["python", "sql", "machine learning", "api", "docker"]
    text = (profile.resume_text or "").lower()

    keyword_matches = sum(1 for k in keywords if k in text)

    if keyword_matches >= 3:
        score += 20
    else:
        suggestions.append("Add more relevant technical keywords")

    return {
        "score": score,
        "suggestions": suggestions
    }
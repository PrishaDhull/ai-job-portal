from services.job_matcher import compute_match_score


def calculate_advanced_ats_score(profile, job):

    suggestions = []

    # -------------------------
    # 1. Semantic Match (60%)
    # -------------------------
    semantic_score = compute_match_score(
        profile.resume_text,
        job.description
    )

    # -------------------------
    # 2. Skills Match (25%)
    # -------------------------
    job_skills = set(job.description.lower().split())
    candidate_skills = set((profile.skills or "").lower().split(","))

    skill_matches = job_skills.intersection(candidate_skills)

    if job_skills:
        skill_score = (len(skill_matches) / len(candidate_skills)) * 100 if candidate_skills else 0
    else:
        skill_score = 0

    # Suggestions for missing skills
    missing_skills = job_skills - candidate_skills
    for skill in list(missing_skills)[:3]:
        suggestions.append(f"Missing skill: {skill.strip()}")

    # -------------------------
    # 3. Keyword Match (15%)
    # -------------------------
    resume_text = (profile.resume_text or "").lower()
    job_words = set(job.description.lower().split())

    keyword_matches = sum(1 for word in job_words if word in resume_text)

    keyword_score = (keyword_matches / len(job_words)) * 100 if job_words else 0

    if keyword_score < 50:
        suggestions.append("Add more job-relevant keywords")

    # -------------------------
    # Final Score
    # -------------------------
    final_score = (
        0.6 * semantic_score +
        0.25 * skill_score +
        0.15 * keyword_score
    )

    return {
        "score": round(final_score, 2),
        "breakdown": {
            "semantic_match": round(semantic_score, 2),
            "skills_match": round(skill_score, 2),
            "keyword_match": round(keyword_score, 2)
        },
        "suggestions": suggestions[:5]
    }
from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity


# Load model only once (important for performance)
model = SentenceTransformer("all-MiniLM-L6-v2")


def compute_match_score(resume_text: str, job_description: str) -> float:
    """
    Compute semantic similarity between resume and job description
    """

    if not resume_text or not job_description:
        return 0.0

    # Generate embeddings
    resume_embedding = model.encode(resume_text)
    job_embedding = model.encode(job_description)

    # Compute cosine similarity
    similarity = cosine_similarity(
        [resume_embedding],
        [job_embedding]
    )[0][0]

    # Convert to percentage
    match_score = round(similarity * 100, 2)

    return float(match_score)
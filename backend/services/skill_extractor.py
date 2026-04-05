import spacy

nlp = spacy.load("en_core_web_sm")

SKILLS = [
    "python",
    "java",
    "c++",
    "sql",
    "machine learning",
    "deep learning",
    "fastapi",
    "django",
    "flask",
    "docker",
    "kubernetes",
    "aws",
    "react",
    "node",
    "pytorch",
    "tensorflow"
]


def extract_skills(text):

    text = text.lower()

    found_skills = []

    for skill in SKILLS:
        if skill in text:
            found_skills.append(skill)

    return list(set(found_skills))
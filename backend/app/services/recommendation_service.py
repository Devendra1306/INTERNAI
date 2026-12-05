import logging
from typing import List, Dict, Any
from bson import ObjectId
from datetime import datetime

logger = logging.getLogger(__name__)

SKILL_ALIASES: Dict[str, str] = {
    # Python
    "py": "python", "python3": "python", "python 3": "python",
    # JavaScript
    "js": "javascript", "javascript": "javascript", "es6": "javascript", "es2015": "javascript",
    "typescript": "typescript", "ts": "typescript",
    # Web frameworks
    "react": "react", "reactjs": "react", "react.js": "react",
    "angular": "angular", "angularjs": "angular",
    "vue": "vue", "vuejs": "vue", "vue.js": "vue",
    "node": "nodejs", "node.js": "nodejs", "nodejs": "nodejs",
    "express": "expressjs", "express.js": "expressjs",
    "next": "nextjs", "next.js": "nextjs",
    "nuxt": "nuxtjs", "nuxt.js": "nuxtjs",
    # Backend
    "fastapi": "fastapi", "flask": "flask", "django": "django",
    "spring": "spring", "spring boot": "springboot", "springboot": "springboot",
    "laravel": "laravel", "rails": "rails", "ruby on rails": "rails",
    # Databases
    "mongo": "mongodb", "mongodb": "mongodb",
    "postgres": "postgresql", "postgresql": "postgresql",
    "mysql": "mysql", "mariadb": "mysql",
    "redis": "redis", "sqlite": "sqlite",
    "cassandra": "cassandra", "dynamodb": "dynamodb",
    # Cloud
    "aws": "aws", "amazon web services": "aws",
    "gcp": "gcp", "google cloud": "gcp",
    "azure": "azure", "microsoft azure": "azure",
    # DevOps
    "docker": "docker", "k8s": "kubernetes", "kubernetes": "kubernetes",
    "ci/cd": "cicd", "jenkins": "jenkins", "github actions": "github actions",
    # ML/AI
    "ml": "machine learning", "machine learning": "machine learning",
    "ai": "artificial intelligence", "dl": "deep learning", "deep learning": "deep learning",
    "tensorflow": "tensorflow", "tf": "tensorflow",
    "pytorch": "pytorch", "torch": "pytorch",
    "sklearn": "scikit-learn", "scikit learn": "scikit-learn", "scikit-learn": "scikit-learn",
    "pandas": "pandas", "numpy": "numpy", "matplotlib": "matplotlib",
    "nlp": "nlp", "natural language processing": "nlp",
    "cv": "computer vision", "computer vision": "computer vision",
    # Mobile
    "android": "android", "ios": "ios", "swift": "swift",
    "flutter": "flutter", "dart": "dart",
    "react native": "react native",
    # Languages
    "java": "java", "c++": "c++", "cpp": "c++",
    "c#": "c#", "csharp": "c#",
    "go": "golang", "golang": "golang",
    "rust": "rust", "kotlin": "kotlin",
    "ruby": "ruby", "php": "php", "scala": "scala",
    "r": "r", "matlab": "matlab",
    # Tools
    "git": "git", "github": "github", "gitlab": "gitlab",
    "linux": "linux", "unix": "linux",
    "bash": "bash", "shell": "bash",
    "graphql": "graphql", "rest": "rest api", "rest api": "rest api",
    "grpc": "grpc", "websocket": "websockets", "websockets": "websockets",
    # Design
    "figma": "figma", "adobe xd": "adobe xd",
    "css": "css", "html": "html", "sass": "sass", "scss": "sass",
    "tailwind": "tailwindcss", "tailwindcss": "tailwindcss",
    "bootstrap": "bootstrap",
    # Testing
    "jest": "jest", "pytest": "pytest", "junit": "junit",
    "selenium": "selenium", "cypress": "cypress",
}


def normalize_skill(skill: str) -> str:
    s = skill.lower().strip()
    return SKILL_ALIASES.get(s, s)


def calculate_skill_similarity(student_skills: List[str], required_skills: List[str]) -> float:
    if not required_skills:
        return 1.0
    student_normalized = {normalize_skill(s) for s in student_skills}
    required_normalized = [normalize_skill(s) for s in required_skills]
    matched = sum(1 for s in required_normalized if s in student_normalized)
    return matched / len(required_normalized)


def calculate_eligibility_score(profile: dict, internship: dict) -> float:
    score = 0.5  # base
    student_degree = (profile.get("degree") or "").lower()
    emp_type = (internship.get("employment_type") or "").lower()
    if "intern" in emp_type or "internship" in emp_type:
        score += 0.3
    if student_degree:
        score += 0.2
    return min(score, 1.0)


def calculate_project_relevance(projects: List[dict], description: str) -> float:
    if not projects or not description:
        return 0.0
    desc_lower = description.lower()
    score = 0.0
    for project in projects:
        techs = [t.lower() for t in project.get("technologies", [])]
        title = (project.get("title") or "").lower()
        matches = sum(1 for t in techs if t in desc_lower)
        if title in desc_lower:
            matches += 1
        score += min(matches * 0.1, 0.3)
    return min(score, 1.0)


def calculate_preference_match(preferences: dict, internship: dict) -> float:
    if not preferences:
        return 0.5
    score = 0.0
    factors = 0

    # Location preference
    pref_loc = (preferences.get("preferred_location") or "").lower()
    intern_loc = (internship.get("location") or "").lower()
    remote_pref = (preferences.get("remote_pref") or "any").lower()
    is_remote = internship.get("is_remote", False)

    factors += 1
    if remote_pref == "remote" and is_remote:
        score += 1.0
    elif remote_pref == "onsite" and not is_remote:
        score += 1.0
    elif remote_pref == "any":
        score += 0.8
    elif pref_loc and pref_loc in intern_loc:
        score += 0.9
    else:
        score += 0.3

    # Stipend
    min_stipend = preferences.get("min_stipend")
    salary_min = internship.get("salary_min")
    if min_stipend and salary_min:
        factors += 1
        score += 1.0 if salary_min >= min_stipend else 0.2

    return score / factors if factors else 0.5


def calculate_career_interest_match(interests: List[str], internship: dict) -> float:
    if not interests:
        return 0.5
    desc = (internship.get("description") or "").lower()
    title = (internship.get("title") or "").lower()
    combined = desc + " " + title
    matches = sum(1 for interest in interests if interest.lower() in combined)
    return min(matches / len(interests), 1.0)


def calculate_match_score(profile: dict, internship: dict) -> dict:
    skills_list = [s.get("name", "") if isinstance(s, dict) else str(s) for s in profile.get("skills", [])]
    required_skills = internship.get("skills", [])
    description = internship.get("description", "")
    preferences = profile.get("career_preferences") or {}
    interests = preferences.get("desired_roles", [])
    projects = profile.get("projects", [])

    skill_score = calculate_skill_similarity(skills_list, required_skills)
    eligibility_score = calculate_eligibility_score(profile, internship)
    project_score = calculate_project_relevance(projects, description)
    preference_score = calculate_preference_match(preferences, internship)
    interest_score = calculate_career_interest_match(interests, internship)

    # Weighted total
    total = (
        skill_score * 0.40 +
        eligibility_score * 0.20 +
        project_score * 0.15 +
        preference_score * 0.15 +
        interest_score * 0.10
    ) * 100

    student_normalized = {normalize_skill(s) for s in skills_list}
    required_normalized = [normalize_skill(s) for s in required_skills]
    matched_skills = [s for s in required_normalized if s in student_normalized]
    missing_skills = [s for s in required_normalized if s not in student_normalized]

    return {
        "total_score": round(total, 2),
        "skill_score": round(skill_score * 100, 2),
        "eligibility_score": round(eligibility_score * 100, 2),
        "project_score": round(project_score * 100, 2),
        "interest_score": round(interest_score * 100, 2),
        "preference_score": round(preference_score * 100, 2),
        "matched_skills": matched_skills,
        "missing_skills": missing_skills,
    }


async def generate_recommendations(db, user_id: str, limit: int = 20) -> list:
    try:
        profile = await db.profiles.find_one({"user_id": user_id})
        if not profile:
            profile = await db.student_profiles.find_one({"user_id": user_id})
        user = await db.users.find_one({"_id": ObjectId(user_id)})
        if not profile:
            profile = {}
        if user:
            profile["degree"] = profile.get("degree") or user.get("degree")
            profile["college"] = profile.get("college") or user.get("college")

        internships = await db.internships.find({"status": "active"}).limit(200).to_list(200)

        recommendations = []
        for internship in internships:
            internship_id = str(internship["_id"])
            match = calculate_match_score(profile, internship)
            recommendations.append({
                "user_id": user_id,
                "internship_id": internship_id,
                "internship": {**internship, "_id": internship_id},
                **match,
                "generated_at": datetime.utcnow(),
            })

        recommendations.sort(key=lambda x: x["total_score"], reverse=True)
        recommendations = recommendations[:limit]

        # Cache in DB
        if recommendations:
            await db.recommendations.delete_many({"user_id": user_id})
            await db.recommendations.insert_many([
                {k: v for k, v in r.items() if k != "internship"}
                for r in recommendations
            ])

        return recommendations
    except Exception as e:
        logger.error(f"generate_recommendations error: {e}")
        return []

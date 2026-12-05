import pytest
from app.services.recommendation_service import (
    normalize_skill,
    calculate_skill_similarity,
    calculate_match_score,
)


def test_normalize_skill():
    """Skill normalization should lowercase and strip whitespace."""
    assert normalize_skill("  Python  ") == "python"
    assert normalize_skill("Machine Learning") == "machine learning"
    assert normalize_skill("REST API") == "rest api"


def test_calculate_skill_similarity_exact_match():
    """Exact skill match should return similarity of 1.0."""
    score = calculate_skill_similarity("python", "python")
    assert score == pytest.approx(1.0)


def test_calculate_skill_similarity_partial_match():
    """Related skills should return a score between 0 and 1."""
    score = calculate_skill_similarity("javascript", "typescript")
    assert 0.0 < score < 1.0


def test_calculate_match_score():
    """Match score should be a float between 0 and 100."""
    user_skills = ["Python", "FastAPI", "MongoDB", "Docker"]
    internship_skills = ["Python", "Django", "PostgreSQL"]

    score = calculate_match_score(user_skills, internship_skills)
    assert 0.0 <= score <= 100.0
    # Python is an exact match so score should be non-zero
    assert score > 0.0

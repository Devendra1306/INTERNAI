import pytest
from unittest.mock import AsyncMock, patch, MagicMock

from app.services.gemini_service import GeminiService


@pytest.fixture
def gemini_service():
    return GeminiService()


@pytest.mark.asyncio
async def test_parse_resume_returns_dict(gemini_service):
    """parse_resume should return a dictionary with structured data."""
    mock_response_text = """
    {
        "skills": ["Python", "FastAPI"],
        "education": [{"institution": "IIT Delhi", "degree": "B.Tech"}],
        "experience": [],
        "projects": []
    }
    """
    with patch.object(
        gemini_service,
        "_generate_content",
        new_callable=AsyncMock,
        return_value=mock_response_text,
    ):
        result = await gemini_service.parse_resume("Sample resume text content")

    assert isinstance(result, dict)
    assert "skills" in result
    assert "Python" in result["skills"]


@pytest.mark.asyncio
async def test_parse_resume_handles_api_error_gracefully(gemini_service):
    """parse_resume should return a default dict on API failure, not raise."""
    with patch.object(
        gemini_service,
        "_generate_content",
        new_callable=AsyncMock,
        side_effect=Exception("Gemini API error"),
    ):
        result = await gemini_service.parse_resume("Sample resume text content")

    # Should return a dict (possibly empty/default), not raise
    assert isinstance(result, dict)


@pytest.mark.asyncio
async def test_analyze_resume_returns_score(gemini_service):
    """analyze_resume should return a numeric score between 0 and 100."""
    mock_response_text = '{"score": 78, "feedback": "Good resume overall."}'
    with patch.object(
        gemini_service,
        "_generate_content",
        new_callable=AsyncMock,
        return_value=mock_response_text,
    ):
        result = await gemini_service.analyze_resume("Sample resume text content")

    assert "score" in result
    assert 0 <= result["score"] <= 100

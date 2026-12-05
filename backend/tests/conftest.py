import pytest
import pytest_asyncio
from httpx import AsyncClient, ASGITransport

from app.main import app
from app.database.session import get_database
from app.core.security import get_password_hash, create_access_token


# ---------------------------------------------------------------------------
# Fixtures
# ---------------------------------------------------------------------------

@pytest_asyncio.fixture
async def async_client():
    """HTTP client wired to the FastAPI app."""
    async with AsyncClient(
        transport=ASGITransport(app=app), base_url="http://test"
    ) as client:
        yield client


@pytest_asyncio.fixture
async def db():
    """Return the Motor test database."""
    database = await get_database()
    yield database
    # Teardown – drop test collections after each test
    await database["users"].drop()
    await database["internships"].drop()


@pytest_asyncio.fixture
async def test_user(db):
    """Insert and return a plain test user document."""
    user = {
        "email": "test@example.com",
        "full_name": "Test User",
        "hashed_password": get_password_hash("testpass123"),
        "role": "student",
        "is_active": True,
        "college": "Test College",
        "degree": "B.Tech",
        "graduation_year": 2025,
    }
    result = await db["users"].insert_one(user)
    user["_id"] = result.inserted_id
    return user


@pytest_asyncio.fixture
async def auth_headers(test_user):
    """Return Authorization headers for the test user."""
    token = create_access_token(data={"sub": test_user["email"]})
    return {"Authorization": f"Bearer {token}"}


@pytest_asyncio.fixture
async def sample_internship(db):
    """Insert and return a sample internship document."""
    internship = {
        "title": "Software Engineering Intern",
        "company": "TechCorp",
        "location": "Bangalore, India",
        "is_remote": False,
        "description": "Work on cutting-edge software projects.",
        "skills": ["Python", "FastAPI", "MongoDB"],
        "employment_type": "Internship",
        "source": "test",
        "status": "active",
    }
    result = await db["internships"].insert_one(internship)
    internship["_id"] = result.inserted_id
    return internship

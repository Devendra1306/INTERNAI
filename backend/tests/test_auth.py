import pytest


@pytest.mark.asyncio
async def test_register_new_user(async_client, db):
    """A new user should be registered successfully."""
    payload = {
        "email": "newuser@example.com",
        "password": "securepass123",
        "full_name": "New User",
        "college": "IIT Delhi",
        "degree": "B.Tech",
        "graduation_year": 2026,
    }
    response = await async_client.post("/auth/register", json=payload)
    assert response.status_code == 201
    data = response.json()
    assert data["email"] == payload["email"]
    assert "hashed_password" not in data


@pytest.mark.asyncio
async def test_login_valid_credentials(async_client, test_user):
    """Valid credentials should return a JWT token."""
    response = await async_client.post(
        "/auth/login",
        json={"email": "test@example.com", "password": "testpass123"},
    )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"


@pytest.mark.asyncio
async def test_login_invalid_credentials(async_client, test_user):
    """Wrong password should return 401."""
    response = await async_client.post(
        "/auth/login",
        json={"email": "test@example.com", "password": "wrongpassword"},
    )
    assert response.status_code == 401


@pytest.mark.asyncio
async def test_get_me_authenticated(async_client, test_user, auth_headers):
    """Authenticated request should return the current user."""
    response = await async_client.get("/auth/me", headers=auth_headers)
    assert response.status_code == 200
    data = response.json()
    assert data["email"] == test_user["email"]
    assert "hashed_password" not in data


@pytest.mark.asyncio
async def test_get_me_unauthenticated(async_client):
    """Request without token should return 401."""
    response = await async_client.get("/auth/me")
    assert response.status_code == 401

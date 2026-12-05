import pytest


@pytest.mark.asyncio
async def test_list_internships_empty(async_client, db):
    """With no internships in DB, endpoint should return an empty list."""
    response = await async_client.get("/internships")
    assert response.status_code == 200
    data = response.json()
    # Expect paginated response with empty items list
    assert isinstance(data.get("items", data), list)


@pytest.mark.asyncio
async def test_search_internships(async_client, sample_internship):
    """Searching by title keyword should return matching internships."""
    response = await async_client.get(
        "/internships/search", params={"q": "Software Engineering"}
    )
    assert response.status_code == 200
    data = response.json()
    items = data.get("items", data)
    assert len(items) >= 1
    assert any(
        "Software Engineering" in item["title"] for item in items
    )


@pytest.mark.asyncio
async def test_get_internship_not_found(async_client):
    """Requesting a non-existent internship ID should return 404."""
    response = await async_client.get(
        "/internships/000000000000000000000000"  # valid but non-existent ObjectId
    )
    assert response.status_code == 404

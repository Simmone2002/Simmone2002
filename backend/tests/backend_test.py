import os
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://golden-union.preview.emergentagent.com').rstrip('/')


@pytest.fixture(scope="module")
def api_client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---- Health ----
class TestHealth:
    def test_health(self, api_client):
        r = api_client.get(f"{BASE_URL}/api/health", timeout=20)
        assert r.status_code == 200
        d = r.json()
        assert d.get("status") == "ok"
        assert d.get("resend") is True
        assert d.get("recipient") is True


# ---- RSVP creation + persistence ----
class TestRSVP:
    def test_create_rsvp_persists(self, api_client):
        payload = {
            "name": "TEST_Reviewer",
            "guests": 2,
            "events": ["mehndi", "nikkah"],
            "dietary": "Vegetarian",
            "message": "Looking forward!",
            "email": "test_reviewer@example.com",
        }
        r = api_client.post(f"{BASE_URL}/api/rsvp", json=payload, timeout=30)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["name"] == payload["name"]
        assert data["guests"] == 2
        assert "mehndi" in data["events"] and "nikkah" in data["events"]
        assert data["dietary"] == "Vegetarian"
        assert "id" in data and isinstance(data["id"], str)

        # GET list and ensure our record is present and _id not exposed
        r2 = api_client.get(f"{BASE_URL}/api/rsvps", timeout=20)
        assert r2.status_code == 200
        rows = r2.json()
        assert isinstance(rows, list)
        for row in rows:
            assert "_id" not in row
        assert any(row.get("name") == "TEST_Reviewer" for row in rows)

    def test_guests_validation_low(self, api_client):
        r = api_client.post(f"{BASE_URL}/api/rsvp", json={
            "name": "TEST_bad", "guests": 0, "events": []
        }, timeout=20)
        assert r.status_code == 422

    def test_guests_validation_high(self, api_client):
        r = api_client.post(f"{BASE_URL}/api/rsvp", json={
            "name": "TEST_bad", "guests": 21, "events": []
        }, timeout=20)
        assert r.status_code == 422

    def test_minimal_payload(self, api_client):
        r = api_client.post(f"{BASE_URL}/api/rsvp", json={
            "name": "TEST_Minimal", "guests": 1, "events": []
        }, timeout=30)
        assert r.status_code == 200
        d = r.json()
        assert d["name"] == "TEST_Minimal"
        assert d["dietary"] == ""
        assert d["events"] == []

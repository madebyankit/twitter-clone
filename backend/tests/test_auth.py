import pytest


def test_register_then_login_returns_bearer_token(client):
    payload = {"name": "Ann", "username": "ann", "email": "ann@example.com", "password": "password123"}
    registered = client.post("/auth/new", json=payload)
    assert registered.status_code == 201
    assert registered.json()["username"] == "ann"
    assert "password_hash" not in registered.json()

    response = client.post("/auth/token", data={"username": "ann", "password": "password123"})

    assert response.status_code == 200
    body = response.json()
    assert body["token_type"] == "bearer"
    assert body["access_token"].count(".") == 2


def test_register_rejects_duplicate_username(client, register):
    register("ann")
    payload = {"name": "Other", "username": "ann", "email": "other@example.com", "password": "password123"}

    assert client.post("/auth/new", json=payload).status_code == 409


def test_register_rejects_duplicate_email_with_clear_error(client, register):
    register("ann")
    payload = {"name": "Other", "username": "other", "email": "ann@example.com", "password": "password123"}

    response = client.post("/auth/new", json=payload)

    assert response.status_code == 409
    assert response.json() == {
        "code": "conflict",
        "message": "Email already registered.",
        "details": {"field": "email"},
    }


def test_register_rejects_password_shorter_than_8(client):
    payload = {"name": "Ann", "username": "ann", "email": "ann@example.com", "password": "short12"}

    assert client.post("/auth/new", json=payload).status_code == 422


@pytest.mark.parametrize("username", ["bob#2", "a/b", "with space", "x" * 31, ""])
def test_register_rejects_usernames_that_are_not_url_safe(client, username):
    payload = {"name": "Bob", "username": username, "email": "bob@example.com", "password": "password123"}

    assert client.post("/auth/new", json=payload).status_code == 422


def test_login_with_wrong_password_is_401(client, register):
    register("ann")

    response = client.post("/auth/token", data={"username": "ann", "password": "wrong-password"})

    assert response.status_code == 401
    assert response.headers["www-authenticate"] == "Bearer"
    assert response.json()["code"] == "unauthenticated"


def test_login_with_unknown_user_is_401(client):
    response = client.post("/auth/token", data={"username": "nobody", "password": "password123"})

    assert response.status_code == 401


@pytest.mark.parametrize("headers", [{}, {"Authorization": "Bearer not-a-jwt"}])
def test_protected_route_without_valid_token_is_401(client, headers):
    assert client.get("/chats", headers=headers).status_code == 401

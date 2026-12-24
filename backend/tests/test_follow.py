import pytest


def follow_status(client, user, other_id):
    return client.get("/follow/status", params={"uid": other_id}, headers=user["headers"]).json()


def test_follow_then_status_shows_following(client, register):
    ann, bob = register("ann"), register("bob")

    response = client.post("/follow", params={"uid": bob["id"]}, headers=ann["headers"])

    assert response.status_code == 200
    # "follower" means: the current user follows uid. "following" means: uid follows the current user.
    assert follow_status(client, ann, bob["id"]) == {"follower": True, "following": False}
    assert follow_status(client, bob, ann["id"]) == {"follower": False, "following": True}


def test_follow_twice_is_400(client, register):
    ann, bob = register("ann"), register("bob")
    client.post("/follow", params={"uid": bob["id"]}, headers=ann["headers"])

    assert client.post("/follow", params={"uid": bob["id"]}, headers=ann["headers"]).status_code == 400


def test_follow_self_is_400(client, register):
    ann = register("ann")

    assert client.post("/follow", params={"uid": ann["id"]}, headers=ann["headers"]).status_code == 400


@pytest.mark.xfail(strict=True, reason="bug: following an unknown user hits a DB foreign-key error (500)")
def test_follow_unknown_user_is_404(client, register):
    ann = register("ann")

    assert client.post("/follow", params={"uid": 999}, headers=ann["headers"]).status_code == 404


def test_unfollow(client, register):
    ann, bob = register("ann"), register("bob")
    client.post("/follow", params={"uid": bob["id"]}, headers=ann["headers"])

    response = client.delete("/follow/un", params={"uid": bob["id"]}, headers=ann["headers"])

    assert response.status_code == 200
    assert follow_status(client, ann, bob["id"])["follower"] is False


def test_unfollow_when_not_following_is_400(client, register):
    ann, bob = register("ann"), register("bob")

    assert client.delete("/follow/un", params={"uid": bob["id"]}, headers=ann["headers"]).status_code == 400


def test_remove_follower(client, register):
    ann, bob = register("ann"), register("bob")
    client.post("/follow", params={"uid": ann["id"]}, headers=bob["headers"])

    response = client.delete("/follow/rm", params={"uid": bob["id"]}, headers=ann["headers"])

    assert response.status_code == 200
    assert follow_status(client, ann, bob["id"])["following"] is False


def test_remove_follower_who_does_not_follow_is_400(client, register):
    ann, bob = register("ann"), register("bob")

    assert client.delete("/follow/rm", params={"uid": bob["id"]}, headers=ann["headers"]).status_code == 400


@pytest.mark.xfail(strict=True, reason="bug: status for your own id is 400, so your own profile logs an error")
def test_follow_status_for_self_is_all_false(client, register):
    ann = register("ann")

    response = client.get("/follow/status", params={"uid": ann["id"]}, headers=ann["headers"])

    assert response.status_code == 200
    assert response.json() == {"follower": False, "following": False}

def test_users_by_ids_include_follower_count(client, register):
    ann, bob, cat = register("ann"), register("bob"), register("cat")
    client.post("/follow", params={"uid": ann["id"]}, headers=bob["headers"])
    client.post("/follow", params={"uid": ann["id"]}, headers=cat["headers"])

    response = client.post("/user/ids", json={"ids": [ann["id"], bob["id"]]}, headers=ann["headers"])

    assert response.status_code == 200
    counts = {u["username"]: u["follower_count"] for u in response.json()}
    assert counts == {"ann": 2, "bob": 0}


def test_users_by_ids_null_returns_everyone(client, register):
    ann = register("ann")
    register("bob")

    response = client.post("/user/ids", json={"ids": None}, headers=ann["headers"])

    assert {u["username"] for u in response.json()} == {"ann", "bob"}


def test_search_matches_name_case_insensitively(client, register):
    ann = register("ann", name="Ann Lee")
    register("bob", name="Bob Ray")

    response = client.get("/user/search", params={"q": "LEE"}, headers=ann["headers"])

    assert [u["username"] for u in response.json()] == ["ann"]


def test_search_matches_username(client, register):
    ann = register("ann_codes", name="Ann Lee")

    response = client.get("/user/search", params={"q": "codes"}, headers=ann["headers"])

    assert [u["username"] for u in response.json()] == ["ann_codes"]


def test_search_treats_percent_literally(client, register):
    ann = register("ann", name="Ann Lee")

    response = client.get("/user/search", params={"q": "%"}, headers=ann["headers"])

    assert response.json() == []


def test_search_requires_query(client, register):
    ann = register("ann")

    assert client.get("/user/search", params={"q": ""}, headers=ann["headers"]).status_code == 422


def test_profile_lists_post_follower_and_following_ids(client, register):
    ann, bob = register("ann"), register("bob")
    post_id = client.post("/posts", data={"tweet": "a tweet here"}, headers=ann["headers"]).json()["header"]["id"]
    client.post("/follow", params={"uid": ann["id"]}, headers=bob["headers"])

    response = client.get("/user/profile", params={"q": "ann"}, headers=bob["headers"])

    assert response.status_code == 200
    body = response.json()
    assert body["base_data"]["username"] == "ann"
    assert body["base_data"]["email"] == "ann@example.com"
    assert "password_hash" not in body["base_data"]
    assert body["posts"] == [post_id]
    assert body["followers"] == [bob["id"]]
    assert body["following"] == []


def test_profile_of_unknown_user_is_404(client, register):
    ann = register("ann")

    assert client.get("/user/profile", params={"q": "nobody"}, headers=ann["headers"]).status_code == 404

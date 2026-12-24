from pathlib import Path

PNG_BYTES = b"\x89PNG\r\n\x1a\n" + b"\x00" * 32


def create_post(client, headers, tweet="hello world from tests", **kwargs):
    response = client.post("/posts", data={"tweet": tweet}, headers=headers, **kwargs)
    assert response.status_code == 200, response.text
    return response.json()


def list_posts(client, headers, ids=None):
    response = client.post("/posts/ids", json={"ids": ids}, headers=headers)
    assert response.status_code == 200, response.text
    return response.json()


def test_create_text_post_returns_full_post_shape(client, register):
    ann = register("ann", name="Ann Lee")

    post = create_post(client, ann["headers"], tweet="my first tweet")

    assert post["header"]["name"] == "Ann Lee"
    assert post["header"]["username"] == "ann"
    assert post["content"] == {"tweet": "my first tweet", "post_img_url": None}
    assert post["metric"] == {"like_count": 0, "comment_count": 0, "retweet_count": 0}
    assert post["comment"] == []


def test_list_all_posts_newest_first(client, register):
    ann = register("ann")
    create_post(client, ann["headers"], tweet="older tweet")
    create_post(client, ann["headers"], tweet="newer tweet")

    tweets = [p["content"]["tweet"] for p in list_posts(client, ann["headers"])]

    assert tweets == ["newer tweet", "older tweet"]


def test_list_posts_by_ids_returns_only_those(client, register):
    ann = register("ann")
    first = create_post(client, ann["headers"], tweet="first tweet")
    create_post(client, ann["headers"], tweet="second tweet")

    posts = list_posts(client, ann["headers"], ids=[first["header"]["id"]])

    assert [p["content"]["tweet"] for p in posts] == ["first tweet"]


def test_list_posts_with_empty_ids_returns_nothing(client, register):
    ann = register("ann")
    create_post(client, ann["headers"])

    assert list_posts(client, ann["headers"], ids=[]) == []


def test_post_with_png_is_stored_locally_and_served(client, register):
    ann = register("ann")

    post = create_post(client, ann["headers"], files={"image": ("pic.png", PNG_BYTES, "image/png")})

    url = post["content"]["post_img_url"]
    assert url.startswith("http://localhost:8000/uploads/")
    assert url.endswith(".png")
    served = client.get(url.removeprefix("http://localhost:8000"))
    assert served.status_code == 200
    assert served.content == PNG_BYTES


def test_post_rejects_file_that_is_not_an_image(client, register):
    ann = register("ann")

    response = client.post(
        "/posts",
        data={"tweet": "bad file"},
        files={"image": ("fake.png", b"just some text", "image/png")},
        headers=ann["headers"],
    )

    assert response.status_code == 400


def test_post_rejects_image_over_5mb(client, register):
    ann = register("ann")
    too_big = PNG_BYTES + b"\x00" * (5 * 1024 * 1024)

    response = client.post(
        "/posts", data={"tweet": "big file"}, files={"image": ("big.png", too_big, "image/png")}, headers=ann["headers"]
    )

    assert response.status_code == 413


def test_comment_appears_on_post_with_count(client, register):
    ann = register("ann")
    bob = register("bob", name="Bob Ray")
    post_id = create_post(client, ann["headers"])["header"]["id"]

    response = client.post("/posts/comments", json={"post_id": post_id, "text": "nice one"}, headers=bob["headers"])

    assert response.status_code == 200
    assert response.json()["posted_by"] == "Bob Ray"
    [post] = list_posts(client, ann["headers"], ids=[post_id])
    assert post["metric"]["comment_count"] == 1
    assert post["comment"][0]["text"] == "nice one"
    assert post["comment"][0]["user_id"] == bob["id"]


def test_comment_on_missing_post_is_404(client, register):
    ann = register("ann")

    response = client.post("/posts/comments", json={"post_id": 999, "text": "hello"}, headers=ann["headers"])

    assert response.status_code == 404


def test_post_rejects_empty_and_over_280_char_tweets(client, register):
    ann = register("ann")

    assert client.post("/posts", data={"tweet": ""}, headers=ann["headers"]).status_code == 422
    assert client.post("/posts", data={"tweet": "x" * 281}, headers=ann["headers"]).status_code == 422


def test_failed_image_upload_is_502_and_creates_no_post(app, client, register):
    from app.clients.storage import ImageStorage, get_image_storage
    from app.clients.storage.base import ImageStorageError

    class BrokenStorage(ImageStorage):
        async def save(self, data: bytes, extension: str) -> str:
            raise ImageStorageError

    ann = register("ann")
    app.dependency_overrides[get_image_storage] = BrokenStorage
    try:
        response = client.post(
            "/posts",
            data={"tweet": "will fail"},
            files={"image": ("pic.png", PNG_BYTES, "image/png")},
            headers=ann["headers"],
        )
    finally:
        app.dependency_overrides.clear()

    assert response.status_code == 502
    assert response.json()["code"] == "upload_failed"
    assert list_posts(client, ann["headers"]) == []


def test_uploads_dir_is_not_the_repo_folder(app):
    # Guard: tests must write uploads to a temp dir, never backend/uploads.
    from app.core.config import settings

    assert Path(settings.upload_dir).resolve() != (Path(__file__).parents[1] / "uploads").resolve()

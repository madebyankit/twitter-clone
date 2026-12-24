def send(client, user, chat_id, text):
    return client.post(f"/chats/{chat_id}/messages", json={"text": text}, headers=user["headers"])


def test_chats_list_only_my_chats_with_participants_and_history(client, register, create_chat):
    ann, bob, cat = register("ann"), register("bob"), register("cat")
    mine = create_chat(ann["id"], bob["id"])
    create_chat(bob["id"], cat["id"])
    send(client, ann, mine, "hi bob")
    send(client, bob, mine, "hi ann")

    response = client.get("/chats", headers=ann["headers"])

    assert response.status_code == 200
    [chat] = response.json()
    assert chat["id"] == mine
    assert {p["username"] for p in chat["participants"]} == {"ann", "bob"}
    assert [m["text"] for m in chat["history"]] == ["hi bob", "hi ann"]


def test_chat_without_messages_is_listed_with_empty_history(client, register, create_chat):
    ann, bob = register("ann"), register("bob")
    create_chat(ann["id"], bob["id"])

    [chat] = client.get("/chats", headers=ann["headers"]).json()

    assert chat["history"] == []
    assert chat["unread_count"] == 0


def test_send_message_returns_it(client, register, create_chat):
    ann, bob = register("ann"), register("bob")
    chat_id = create_chat(ann["id"], bob["id"])

    response = send(client, ann, chat_id, "hello")

    assert response.status_code == 200
    body = response.json()
    assert body["text"] == "hello"
    assert body["sender_id"] == ann["id"]
    assert body["is_read"] is False


def test_send_message_to_chat_i_am_not_in_is_403(client, register, create_chat):
    ann, bob, cat = register("ann"), register("bob"), register("cat")
    chat_id = create_chat(bob["id"], cat["id"])

    assert send(client, ann, chat_id, "sneaky").status_code == 403


def test_send_message_to_missing_chat_is_404(client, register):
    ann = register("ann")

    assert send(client, ann, 999, "hello").status_code == 404


def test_unread_count_counts_messages_from_the_other_person(client, register, create_chat):
    ann, bob = register("ann"), register("bob")
    chat_id = create_chat(ann["id"], bob["id"])
    send(client, bob, chat_id, "one")
    send(client, bob, chat_id, "two")

    [chat] = client.get("/chats", headers=ann["headers"]).json()

    assert chat["unread_count"] == 2


def test_unread_count_excludes_my_own_messages(client, register, create_chat):
    ann, bob = register("ann"), register("bob")
    chat_id = create_chat(ann["id"], bob["id"])
    send(client, ann, chat_id, "from me")

    [chat] = client.get("/chats", headers=ann["headers"]).json()

    assert chat["unread_count"] == 0


def test_mark_read_clears_my_unread_count_only(client, register, create_chat):
    ann, bob = register("ann"), register("bob")
    chat_id = create_chat(ann["id"], bob["id"])
    send(client, bob, chat_id, "from bob")
    send(client, ann, chat_id, "from ann")

    response = client.post(f"/chats/{chat_id}/read", headers=ann["headers"])

    assert response.status_code == 204
    [ann_chat] = client.get("/chats", headers=ann["headers"]).json()
    [bob_chat] = client.get("/chats", headers=bob["headers"]).json()
    assert ann_chat["unread_count"] == 0
    assert bob_chat["unread_count"] == 1


def test_mark_read_in_chat_i_am_not_in_is_403(client, register, create_chat):
    ann, bob, cat = register("ann"), register("bob"), register("cat")
    chat_id = create_chat(bob["id"], cat["id"])

    assert client.post(f"/chats/{chat_id}/read", headers=ann["headers"]).status_code == 403

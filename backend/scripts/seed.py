"""Demo data for local development.

    python -m scripts.seed           # seed only if the database has no users yet
    python -m scripts.seed --reset   # wipe all rows, then seed

Every demo user's password is their first name twice, e.g. alex_codes / alexalex.
"""

import argparse

from sqlalchemy import func, select, text

from app.core.db import SessionLocal
from app.core.security import hash_password
from app.models import Chat, Comment, Follow, Like, Message, Post, User

TABLES = "messages, chats, comments, likes, follows, posts, users"


def seed_users(db):
    users = [
        User(
            name="Alex Dev",
            username="alex_codes",
            email="alexdev@example.com",
            password_hash=hash_password("alexalex"),
            profile_img_url="https://randomuser.me/api/portraits/men/32.jpg",
            bio="Frontend developer and coffee addict.",
        ),
        User(
            name="Sarah Kim",
            username="sarahkim",
            email="sarah@example.com",
            password_hash=hash_password("sarahsarah"),
            profile_img_url="https://randomuser.me/api/portraits/women/44.jpg",
            bio="Product designer building design systems.",
        ),
        User(
            name="Mike Ross",
            username="mikeross",
            email="mike@example.com",
            password_hash=hash_password("mikemike"),
            profile_img_url="https://randomuser.me/api/portraits/men/41.jpg",
            bio="Backend engineer and API enthusiast.",
        ),
        User(
            name="Emma Stone",
            username="emma_stone",
            email="emma@example.com",
            password_hash=hash_password("emmaemma"),
            profile_img_url="https://randomuser.me/api/portraits/women/12.jpg",
            bio="Traveller and photographer.",
        ),
        User(
            name="John Carter",
            username="johncarter",
            email="john@example.com",
            password_hash=hash_password("johnjohn"),
            profile_img_url="https://randomuser.me/api/portraits/men/15.jpg",
            bio="Building scalable backend systems.",
        ),
        User(
            name="Priya Singh",
            username="priyasingh",
            email="priya@example.com",
            password_hash=hash_password("priyapriya"),
            profile_img_url="https://randomuser.me/api/portraits/women/18.jpg",
            bio="UI/UX Designer who loves clean interfaces.",
        ),
        User(
            name="David Lee",
            username="davidlee",
            email="david@example.com",
            password_hash=hash_password("daviddavid"),
            profile_img_url="https://randomuser.me/api/portraits/men/61.jpg",
            bio="Startup founder and builder.",
        ),
        User(
            name="Sophia Hall",
            username="sophiahall",
            email="sophia@example.com",
            password_hash=hash_password("sophiasophia"),
            profile_img_url="https://randomuser.me/api/portraits/women/60.jpg",
            bio="Content creator sharing tech tips.",
        ),
        User(
            name="Ryan Clark",
            username="ryanclark",
            email="ryan@example.com",
            password_hash=hash_password("ryanryan"),
            profile_img_url="https://randomuser.me/api/portraits/men/72.jpg",
            bio="Learning FastAPI one project at a time.",
        ),
        User(
            name="Olivia White",
            username="oliviawhite",
            email="olivia@example.com",
            password_hash=hash_password("oliviaolivia"),
            profile_img_url="https://randomuser.me/api/portraits/women/77.jpg",
            bio="Tech enthusiast and blogger.",
        ),
    ]

    db.add_all(users)
    db.flush()  # Inserts rows and populates generated IDs without committing.
    return users


def seed_posts(db, users):
    posts = [
        Post(
            user_id=users[0].id,
            tweet="Just launched my new portfolio 🚀",
            post_img_url="https://picsum.photos/1200/800?random=1",
        ),
        Post(user_id=users[1].id, tweet="Working on a new design system today."),
        Post(
            user_id=users[2].id,
            tweet="FastAPI is surprisingly fun to use.",
            post_img_url="https://picsum.photos/1200/800?random=2",
        ),
        Post(
            user_id=users[3].id,
            tweet="Captured an amazing sunset today.",
            post_img_url="https://picsum.photos/1200/800?random=3",
        ),
        Post(user_id=users[4].id, tweet="Database migrations finally working!"),
        Post(
            user_id=users[5].id,
            tweet="Design is how it works, not how it looks.",
            post_img_url="https://picsum.photos/1200/800?random=4",
        ),
        Post(user_id=users[6].id, tweet="Building my next SaaS product."),
        Post(user_id=users[7].id, tweet="Consistency beats motivation."),
        Post(
            user_id=users[8].id,
            tweet="Finished my backend tutorial.",
            post_img_url="https://picsum.photos/1200/800?random=5",
        ),
        Post(user_id=users[9].id, tweet="Weekend coding session started."),
        Post(user_id=users[0].id, tweet="Learning PostgreSQL relationships today."),
        Post(
            user_id=users[1].id,
            tweet="New Figma variables are a game changer.",
            post_img_url="https://picsum.photos/1200/800?random=6",
        ),
        Post(user_id=users[2].id, tweet="Docker finally makes sense now."),
        Post(
            user_id=users[3].id,
            tweet="Travel bucket list keeps growing.",
            post_img_url="https://picsum.photos/1200/800?random=7",
        ),
        Post(user_id=users[4].id, tweet="API performance optimization day."),
        Post(
            user_id=users[5].id,
            tweet="Currently redesigning an enterprise dashboard.",
            post_img_url="https://picsum.photos/1200/800?random=8",
        ),
        Post(user_id=users[6].id, tweet="Shipping fast is underrated."),
        Post(
            user_id=users[7].id,
            tweet="Posted a new productivity video.",
            post_img_url="https://picsum.photos/1200/800?random=9",
        ),
        Post(user_id=users[8].id, tweet="Authentication flow finally complete."),
        Post(
            user_id=users[9].id,
            tweet="Coffee + code = perfect morning.",
            post_img_url="https://picsum.photos/1200/800?random=10",
        ),
    ]

    db.add_all(posts)
    db.flush()  # Inserts posts and populates generated IDs.

    return posts


def seed_follows(db, users):
    follows = [
        Follow(follower_id=users[0].id, following_id=users[1].id),
        Follow(follower_id=users[0].id, following_id=users[2].id),
        Follow(follower_id=users[1].id, following_id=users[0].id),
        Follow(follower_id=users[1].id, following_id=users[5].id),
        Follow(follower_id=users[2].id, following_id=users[0].id),
        Follow(follower_id=users[2].id, following_id=users[4].id),
        Follow(follower_id=users[3].id, following_id=users[0].id),
        Follow(follower_id=users[3].id, following_id=users[7].id),
        Follow(follower_id=users[4].id, following_id=users[5].id),
        Follow(follower_id=users[4].id, following_id=users[6].id),
        Follow(follower_id=users[5].id, following_id=users[0].id),
        Follow(follower_id=users[5].id, following_id=users[1].id),
        Follow(follower_id=users[6].id, following_id=users[2].id),
        Follow(follower_id=users[7].id, following_id=users[3].id),
        Follow(follower_id=users[8].id, following_id=users[0].id),
        Follow(follower_id=users[8].id, following_id=users[5].id),
        Follow(follower_id=users[9].id, following_id=users[1].id),
        Follow(follower_id=users[9].id, following_id=users[8].id),
    ]

    db.add_all(follows)
    db.flush()

    return follows


def seed_likes(db, users, posts):
    likes = [
        Like(post_id=posts[0].id, user_id=users[1].id),
        Like(post_id=posts[0].id, user_id=users[2].id),
        Like(post_id=posts[0].id, user_id=users[5].id),
        Like(post_id=posts[1].id, user_id=users[0].id),
        Like(post_id=posts[1].id, user_id=users[5].id),
        Like(post_id=posts[2].id, user_id=users[0].id),
        Like(post_id=posts[2].id, user_id=users[4].id),
        Like(post_id=posts[2].id, user_id=users[7].id),
        Like(post_id=posts[3].id, user_id=users[1].id),
        Like(post_id=posts[3].id, user_id=users[8].id),
        Like(post_id=posts[4].id, user_id=users[2].id),
        Like(post_id=posts[4].id, user_id=users[3].id),
        Like(post_id=posts[5].id, user_id=users[0].id),
        Like(post_id=posts[5].id, user_id=users[1].id),
        Like(post_id=posts[5].id, user_id=users[6].id),
        Like(post_id=posts[6].id, user_id=users[4].id),
        Like(post_id=posts[7].id, user_id=users[3].id),
        Like(post_id=posts[7].id, user_id=users[9].id),
        Like(post_id=posts[8].id, user_id=users[0].id),
        Like(post_id=posts[8].id, user_id=users[2].id),
        Like(post_id=posts[9].id, user_id=users[5].id),
        Like(post_id=posts[10].id, user_id=users[7].id),
        Like(post_id=posts[11].id, user_id=users[0].id),
        Like(post_id=posts[12].id, user_id=users[1].id),
        Like(post_id=posts[13].id, user_id=users[2].id),
        Like(post_id=posts[14].id, user_id=users[3].id),
        Like(post_id=posts[15].id, user_id=users[4].id),
        Like(post_id=posts[16].id, user_id=users[5].id),
        Like(post_id=posts[17].id, user_id=users[6].id),
        Like(post_id=posts[18].id, user_id=users[7].id),
        Like(post_id=posts[19].id, user_id=users[8].id),
    ]

    db.add_all(likes)
    db.flush()

    return likes


def seed_comments(db, users, posts):
    comments = [
        Comment(
            post_id=posts[0].id,
            user_id=users[1].id,
            text="Congratulations! The portfolio looks amazing.",
        ),
        Comment(post_id=posts[0].id, user_id=users[2].id, text="Love the visual design."),
        Comment(
            post_id=posts[2].id,
            user_id=users[0].id,
            text="FastAPI really is a joy to work with.",
        ),
        Comment(post_id=posts[3].id, user_id=users[7].id, text="Beautiful shot!"),
        Comment(
            post_id=posts[4].id,
            user_id=users[5].id,
            text="Nothing feels better than fixing migrations.",
        ),
        Comment(post_id=posts[5].id, user_id=users[1].id, text="Completely agree with this."),
        Comment(post_id=posts[8].id, user_id=users[3].id, text="Congrats on finishing it!"),
        Comment(
            post_id=posts[10].id,
            user_id=users[4].id,
            text="Relationships are where SQL gets interesting.",
        ),
        Comment(
            post_id=posts[11].id,
            user_id=users[5].id,
            text="Variables have saved me so much time.",
        ),
        Comment(
            post_id=posts[13].id,
            user_id=users[6].id,
            text="Where are you planning to travel next?",
        ),
        Comment(
            post_id=posts[15].id,
            user_id=users[0].id,
            text="Would love to see the final dashboard.",
        ),
        Comment(post_id=posts[16].id, user_id=users[8].id, text="Totally agree."),
        Comment(
            post_id=posts[17].id,
            user_id=users[2].id,
            text="Looking forward to the next video.",
        ),
        Comment(
            post_id=posts[18].id,
            user_id=users[1].id,
            text="Authentication is always the hardest part.",
        ),
        Comment(post_id=posts[19].id, user_id=users[4].id, text="The best combination."),
    ]

    db.add_all(comments)
    db.flush()

    return comments


def seed_chats(db, users):
    chats = [
        Chat(
            user_1=users[0].id,
            user_2=users[1].id,
        ),
        Chat(
            user_1=users[0].id,
            user_2=users[5].id,
        ),
        Chat(
            user_1=users[2].id,
            user_2=users[4].id,
        ),
        Chat(
            user_1=users[3].id,
            user_2=users[7].id,
        ),
        Chat(
            user_1=users[6].id,
            user_2=users[8].id,
        ),
        Chat(
            user_1=users[1].id,
            user_2=users[9].id,
        ),
    ]

    db.add_all(chats)
    db.flush()  # populate chat IDs

    return chats


def seed_messages(db, users, chats):
    messages = [
        Message(
            chat_id=chats[0].id,
            sender_id=users[0].id,
            text="Hey Sarah, how's the design system project going?",
        ),
        Message(
            chat_id=chats[0].id,
            sender_id=users[1].id,
            text="Pretty well! Just wrapping up the component library.",
        ),
        Message(
            chat_id=chats[0].id,
            sender_id=users[0].id,
            text="Nice, would love to see it when it's done.",
        ),
        Message(
            chat_id=chats[1].id,
            sender_id=users[5].id,
            text="Can you review my dashboard redesign?",
        ),
        Message(
            chat_id=chats[1].id,
            sender_id=users[0].id,
            text="Sure, send me the Figma link.",
        ),
        Message(
            chat_id=chats[2].id,
            sender_id=users[2].id,
            text="How are your API optimizations coming along?",
        ),
        Message(
            chat_id=chats[2].id,
            sender_id=users[4].id,
            text="Managed to reduce response times by 30%.",
        ),
        Message(
            chat_id=chats[3].id,
            sender_id=users[3].id,
            text="Loved your latest productivity video.",
        ),
        Message(
            chat_id=chats[3].id,
            sender_id=users[7].id,
            text="Thank you! Working on the next one already.",
        ),
        Message(
            chat_id=chats[4].id,
            sender_id=users[6].id,
            text="Have you finished the FastAPI tutorial?",
        ),
        Message(
            chat_id=chats[4].id,
            sender_id=users[8].id,
            text="Almost, just finishing authentication.",
        ),
        Message(
            chat_id=chats[5].id,
            sender_id=users[1].id,
            text="Want to collaborate on a side project?",
        ),
        Message(
            chat_id=chats[5].id,
            sender_id=users[9].id,
            text="Absolutely, let's discuss ideas.",
        ),
    ]

    db.add_all(messages)
    db.flush()

    return messages


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--reset", action="store_true", help="delete all existing rows before seeding")
    args = parser.parse_args()

    with SessionLocal() as db:
        if args.reset:
            db.execute(text(f"TRUNCATE {TABLES} RESTART IDENTITY CASCADE"))
        elif db.scalar(select(func.count(User.id))):
            print("Database already has users, skipping seed (use --reset to wipe and reseed).")
            return
        users = seed_users(db)
        posts = seed_posts(db, users)
        seed_follows(db, users)
        seed_likes(db, users, posts)
        seed_comments(db, users, posts)
        chats = seed_chats(db, users)
        seed_messages(db, users, chats)
        db.commit()
    print("Seeded demo data.")


if __name__ == "__main__":
    main()

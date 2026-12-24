import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getUsersOptions } from "@/api-client/@tanstack/react-query.gen";
import { getSessionUser } from "@/lib/auth";
import UserRow from "@/features/users/UserRow";

const SUGGESTION_COUNT = 4;

// shortcut: suggests from the full user list (fine for a small local dataset); move to a ranked
// /user/suggestions endpoint once users are paginated.
export default function WhoToFollow() {
  const myId = getSessionUser()?.id;
  const users = useQuery(getUsersOptions());
  const suggestions = (users.data ?? [])
    .filter((user) => user.id !== myId && !user.is_following)
    .slice(0, SUGGESTION_COUNT);

  if (suggestions.length === 0) return null;
  return (
    <section aria-labelledby="who-to-follow" className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
      <h2 id="who-to-follow" className="px-4 pb-1 pt-3 text-lg font-bold">
        Who to follow
      </h2>
      <ul>
        {suggestions.map((user) => (
          <UserRow key={user.id} user={user} compact />
        ))}
      </ul>
      <Link to="/explore" className="block px-4 py-3 text-sm text-brand-400 hover:bg-white/[0.03]">
        Show more
      </Link>
    </section>
  );
}

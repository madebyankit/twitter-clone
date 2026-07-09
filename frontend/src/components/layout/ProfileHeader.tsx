import type { User } from "@/types/User";
import { useParams } from "react-router-dom";
import { useFetch } from "@/hooks/useFetch";
import {
  fetchFollowStatus,
  followUser,
  removeFollow,
  unfollowUser,
} from "@/api/follow";

export default function ProfileHeader({ user }: { user: User }) {
  const { data, loading, error } = useFetch(
    () => fetchFollowStatus(`${user.id}`),
    [user],
  );

  const { username } = useParams();

  function curUser() {
    return localStorage.getItem("user") === username;
  }
  async function follow() {
    try {
      await followUser(`${user.id}`);
      window.location.reload();
    } catch (error) {
      console.log("Could not follow: ", error);
    }
  }
  async function unfollow() {
    try {
      await unfollowUser(`${user.id}`);
      window.location.reload();
    } catch (error) {
      console.log("Could not unfollow: ", error);
    }
  }
  async function remove() {
    try {
      await removeFollow(`${user.id}`);
      window.location.reload();
    } catch (error) {
      console.log("Could not unfollow: ", error);
    }
  }

  return (
    <div className="px-6 pb-6 pt-12 border-b border-gray-600">
      {/* Profile image + button */}
      <div className="flex items-center justify-between">
        {user.profile_img_url ? (
          <img
            src={user.profile_img_url}
            alt="Profile Photo"
            className="mt-2 h-24 w-24 rounded-full border-4 border-white object-cover"
          />
        ) : (
          <p className="flex items-center justify-center mt-2 h-24 w-24 rounded-full border-4 border-white object-cover">
            No Image
          </p>
        )}
        <div className="flex gap-2">
          {!curUser() && loading && <p className="p-4">Loading status...</p>}
          {!curUser() && error && (
            <p className="p-4">
              Could not fetch Follow status: {error.message}
            </p>
          )}
          {curUser() ? (
            <button className="rounded-full border border-gray-400 px-4 py-2 text-sm font-medium hover:bg-gray-800">
              Edit Profile
            </button>
          ) : data?.follower ? (
            <button
              className="rounded-full border border-gray-400 px-4 py-2 text-sm font-medium hover:bg-gray-800"
              onClick={unfollow}
            >
              Unfollow
            </button>
          ) : (
            <button
              className="rounded-full border border-gray-400 px-4 py-2 text-sm font-medium hover:bg-gray-800"
              onClick={follow}
            >
              Follow
            </button>
          )}
          {!curUser() && data?.following && (
            <button
              className="rounded-full border border-gray-400 px-4 py-2 text-sm font-medium hover:bg-gray-800"
              onClick={remove}
            >
              Remove Follower
            </button>
          )}
        </div>
      </div>

      {/* User info */}
      <div className="mt-4">
        <h1 className="text-xl font-bold">{user.name}</h1>
        <p className="text-gray-500">@{user.username}</p>
        <p className="mt-3 text-sm text-gray-400">{user.bio} </p>
      </div>
    </div>
  );
}

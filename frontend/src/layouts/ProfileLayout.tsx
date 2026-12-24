import { useQuery } from "@tanstack/react-query";
import { Outlet, useParams } from "react-router-dom";
import { getUserProfileOptions } from "@/api-client/@tanstack/react-query.gen";
import StatusMessage from "@/components/ui/StatusMessage";
import { getErrorMessage } from "@/lib/api";
import ProfileHeader from "@/features/profile/ProfileHeader";
import ProfileTabs from "@/features/profile/ProfileTabs";

export default function ProfileLayout() {
  const { username = "" } = useParams();
  const profile = useQuery(getUserProfileOptions({ query: { q: username } }));

  return (
    <div className="flex h-screen w-xl flex-col">
      {profile.isPending && <StatusMessage tone="loading" message="Loading profile..." />}
      {profile.isError && (
        <StatusMessage
          tone="error"
          message={`Unable to load profile: ${getErrorMessage(profile.error)}`}
          onRetry={() => profile.refetch()}
        />
      )}
      {profile.data && (
        <>
          <ProfileHeader user={profile.data.base_data} />
          <ProfileTabs username={profile.data.base_data.username} />
          <div className="min-h-0 flex-1">
            <Outlet context={profile.data} />
          </div>
        </>
      )}
    </div>
  );
}

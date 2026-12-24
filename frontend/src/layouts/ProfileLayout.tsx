import { useQuery } from "@tanstack/react-query";
import { Outlet, useParams } from "react-router-dom";
import { getUserProfileOptions } from "@/api-client/@tanstack/react-query.gen";
import PageHeader from "@/components/ui/PageHeader";
import StatusMessage from "@/components/ui/StatusMessage";
import { pluralize } from "@/lib/pluralize";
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
          <PageHeader title={profile.data.base_data.name} subtitle={pluralize(profile.data.posts.length, "post")} />
          <div className="min-h-0 flex-1 overflow-y-auto no-scrollbar">
            <ProfileHeader profile={profile.data} />
            <ProfileTabs username={profile.data.base_data.username} />
            <Outlet context={profile.data} />
          </div>
        </>
      )}
    </div>
  );
}

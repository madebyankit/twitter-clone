import ProfileHeader from "@/components/layout/ProfileHeader";
import ProfileTabs from "@/components/layout/ProfileTabs";
import type { User } from "@/types/User";

export default function Profile({ user }: { user: User }) {
  return (
    <div className="min-w-xl">
      <ProfileHeader user={user} />
      <ProfileTabs />
    </div>
  );
}

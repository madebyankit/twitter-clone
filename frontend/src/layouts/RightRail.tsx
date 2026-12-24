import WhoToFollow from "@/features/users/WhoToFollow";
import { APP_NAME } from "@/lib/config";

export default function RightRail() {
  return (
    <aside aria-label="Suggestions" className="hidden h-screen w-80 shrink-0 flex-col gap-4 overflow-y-auto px-6 py-3 no-scrollbar xl:flex">
      <WhoToFollow />
      <p className="px-4 text-xs leading-relaxed text-zinc-600">
        {APP_NAME} · a Twitter-style demo app built with FastAPI, Postgres and React.
      </p>
    </aside>
  );
}

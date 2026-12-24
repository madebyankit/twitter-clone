import type { ReactNode } from "react";

/** The title bar at the top of each page. */
export default function PageHeader({ title, actions }: { title: string; actions?: ReactNode }) {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-gray-600 px-4">
      <h1 className="truncate text-xl font-bold">{title}</h1>
      {actions}
    </header>
  );
}

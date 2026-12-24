import type { ChangeEvent } from "react";
import SearchIcon from "@/components/ui/Icons/SearchIcon";

interface SearchBarProps {
  label: string;
  placeholder?: string;
  value?: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

export default function SearchBar({ label, placeholder, value, onChange }: SearchBarProps) {
  return (
    <div role="search" className="border-b border-white/10 px-4 py-3">
      <label className="flex items-center gap-3 rounded-full border border-transparent bg-white/[0.06] px-4 py-2.5 text-zinc-500 transition-colors focus-within:border-brand-500 focus-within:bg-transparent focus-within:text-brand-400">
        <SearchIcon />
        <input
          type="search"
          name="search"
          aria-label={label}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="w-full bg-transparent text-[15px] text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
        />
      </label>
    </div>
  );
}

import type { ChangeEvent } from "react";
import Input from "@/components/ui/Input";
import SearchIcon from "@/components/ui/Icons/SearchIcon";

interface SearchBarProps {
  label: string;
  placeholder?: string;
  value?: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

export default function SearchBar({
  label,
  placeholder,
  value,
  onChange,
}: SearchBarProps) {
  return (
    <div
      role="search"
      className="flex h-fit flex-row items-center gap-2 border-b border-gray-600 p-4"
    >
      <span className="text-gray-400">
        <SearchIcon />
      </span>
      <Input
        type="search"
        name="search"
        aria-label={label}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}

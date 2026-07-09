import Input from "@/components/ui/Input";
import SearchIcon from "@/components/ui/Icons/SearchIcon";
import type { SearchInput } from "@/types/Input";

export default function SearchBar({ placeholder, onChange }: SearchInput) {
  return (
    <div className="h-fit flex flex-row items-end gap-2 p-4 border-b border-gray-600">
      <Input
        type="text"
        name="search"
        placeholder={placeholder}
        onChange={onChange}
      />
      <button
        type="button"
        aria-label="Submit"
        className="rounded-full p-2.5 text-gray-700 transition-colors hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800"
      >
        <SearchIcon />
      </button>
    </div>
  );
}

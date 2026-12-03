"use client";

import {
  SearchSelect,
  SearchSelectContent,
  SearchSelectTrigger,
} from "@/registry/sonaui/search-select/search-select";

const people = [
  { value: "nimal", label: "Nimal Perera" },
  { value: "kasun", label: "Kasun Fernando" },
  { value: "ruwan", label: "Ruwan Silva" },
  { value: "sunil", label: "Sunil Rathnayake", disabled: true },
  { value: "chamara", label: "Chamara Bandara" },
  { value: "dinesh", label: "Dinesh Kumara" },
];

/** A narrow trigger with a wider panel, and a disabled choice. */
export default function SearchSelectWide() {
  return (
    <div className="w-40">
      <SearchSelect items={people} defaultValue="kasun">
        <SearchSelectTrigger placeholder="Driver" />
        <SearchSelectContent
          className="w-72"
          align="start"
          searchPlaceholder="Search drivers"
        />
      </SearchSelect>
    </div>
  );
}

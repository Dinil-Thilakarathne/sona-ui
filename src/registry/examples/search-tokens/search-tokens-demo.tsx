"use client";

import { useState } from "react";

import {
  type SearchToken,
  SearchTokens,
} from "@/registry/sonaui/search-tokens/search-tokens";

const fields = [
  {
    id: "status",
    label: "Status",
    options: [
      { value: "open", label: "Open" },
      { value: "review", label: "In review" },
      { value: "done", label: "Done" },
    ],
  },
  {
    id: "assignee",
    label: "Assignee",
    options: [
      { value: "maya", label: "Maya Chen" },
      { value: "noah", label: "Noah Williams" },
      { value: "ava", label: "Ava Patel" },
    ],
  },
];

const issues = [
  { title: "Tab indicator jumps", status: "open", assignee: "maya" },
  { title: "Sheet ignores safe area", status: "review", assignee: "noah" },
  { title: "Tooltip delay is too long", status: "open", assignee: "ava" },
  { title: "Slider loses focus", status: "done", assignee: "maya" },
];

export default function SearchTokensDemo({ disabled }: { disabled?: boolean }) {
  const [tokens, setTokens] = useState<SearchToken[]>([
    { field: "status", value: "open" },
  ]);
  const [query, setQuery] = useState("");
  const results = issues.filter(
    (issue) =>
      tokens.every(
        ({ field, value }) => issue[field as "status" | "assignee"] === value,
      ) && issue.title.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="flex min-h-56 w-96 max-w-full flex-col gap-3">
      <SearchTokens
        fields={fields}
        tokens={tokens}
        onTokensChange={setTokens}
        query={query}
        onQueryChange={setQuery}
        placeholder="Search issues"
        disabled={disabled}
      />
      <ul className="flex flex-col text-sm">
        {results.map((issue) => (
          <li key={issue.title} className="rounded-lg px-3 py-2">
            {issue.title}
          </li>
        ))}
        {results.length === 0 ? (
          <li className="px-3 py-2 text-muted-foreground">
            No matching issues
          </li>
        ) : null}
      </ul>
    </div>
  );
}

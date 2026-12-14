"use client";

import { useId, useState } from "react";
import {
  SearchSelect,
  SearchSelectContent,
  SearchSelectTrigger,
} from "@/registry/sonaui/search-select/search-select";

const districts = [
  "Ampara",
  "Anuradhapura",
  "Badulla",
  "Batticaloa",
  "Colombo",
  "Galle",
  "Gampaha",
  "Hambantota",
  "Jaffna",
  "Kalutara",
  "Kandy",
  "Kegalle",
  "Kilinochchi",
  "Kurunegala",
  "Mannar",
  "Matale",
  "Matara",
  "Monaragala",
  "Mullaitivu",
  "Nuwara Eliya",
  "Polonnaruwa",
  "Puttalam",
  "Ratnapura",
  "Trincomalee",
  "Vavuniya",
].map((name) => ({ value: name.toLowerCase(), label: name }));

export default function SearchSelectDemo() {
  const [district, setDistrict] = useState("");
  const labelId = useId();

  return (
    <div className="flex w-64 flex-col gap-2">
      <span id={labelId} className="text-xs text-muted-foreground">
        Destination district
      </span>
      <SearchSelect
        items={districts}
        value={district}
        onValueChange={setDistrict}
      >
        <SearchSelectTrigger
          placeholder="Select district"
          aria-labelledby={labelId}
        />
        <SearchSelectContent
          searchPlaceholder="Search districts"
          emptyText="No district matches."
        />
      </SearchSelect>
    </div>
  );
}

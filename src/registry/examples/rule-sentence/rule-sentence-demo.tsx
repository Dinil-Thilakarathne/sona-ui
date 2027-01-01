"use client";

import { useState } from "react";

import {
  RuleSentence,
  RuleSentenceChoice,
  RuleSentenceNumber,
  type RuleSentenceValue,
} from "@/registry/sonaui/rule-sentence/rule-sentence";

export default function RuleSentenceDemo({ disabled }: { disabled?: boolean }) {
  const [rule, setRule] = useState<RuleSentenceValue>({
    who: "me",
    metric: "stock",
    operator: "below",
    threshold: 10,
  });

  return (
    <RuleSentence
      aria-label="Stock alert"
      value={rule}
      onValueChange={setRule}
      disabled={disabled}
      className="w-96 max-w-full"
    >
      Notify{" "}
      <RuleSentenceChoice
        name="who"
        label="Recipient"
        options={[
          { value: "me", label: "me" },
          { value: "team", label: "the warehouse team" },
          { value: "everyone", label: "everyone" },
        ]}
      />{" "}
      when{" "}
      <RuleSentenceChoice
        name="metric"
        label="Measure"
        options={[
          { value: "stock", label: "stock" },
          { value: "reserved", label: "reserved stock" },
        ]}
      />{" "}
      <RuleSentenceChoice
        name="operator"
        label="Condition"
        options={[
          { value: "below", label: "falls below" },
          { value: "above", label: "rises above" },
        ]}
      />{" "}
      <RuleSentenceNumber
        name="threshold"
        label="Threshold"
        min={1}
        max={500}
        format={(units) => `${units} ${units === 1 ? "unit" : "units"}`}
      />
      .
    </RuleSentence>
  );
}

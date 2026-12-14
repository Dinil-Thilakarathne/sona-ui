"use client";

import { useState } from "react";

import {
  Stepper,
  StepperContent,
  StepperEdit,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperSummary,
  StepperTitle,
  StepperTrigger,
} from "@/registry/sonaui/stepper/stepper";

const steps = [
  {
    title: "Delivery details",
    summary: "Maya Chen · 14 Harbour Street, Leith",
    body: "Confirm where the order should be delivered.",
  },
  {
    title: "Payment",
    summary: "Visa ending 4242",
    body: "Choose how you would like to pay.",
  },
  {
    title: "Review",
    summary: "Ready to place order",
    body: "Check everything before placing your order.",
  },
];

export default function StepperDemo() {
  const [value, setValue] = useState(1);

  return (
    <Stepper
      layout="stacked"
      orientation="vertical"
      value={value}
      onValueChange={setValue}
      className="w-full max-w-md"
    >
      {steps.map((step, index) => {
        const number = index + 1;
        return (
          <StepperItem key={step.title} step={number}>
            <StepperTrigger>
              <StepperIndicator>{number}</StepperIndicator>
              <StepperTitle>{step.title}</StepperTitle>
            </StepperTrigger>
            <StepperSummary className="pl-11">
              <span className="truncate">{step.summary}</span>
              <StepperEdit />
            </StepperSummary>
            <StepperContent className="pl-11">
              <p className="py-2 text-muted-foreground text-sm">{step.body}</p>
              {number < steps.length ? (
                <button
                  type="button"
                  onClick={() => setValue(number + 1)}
                  className="mb-2 rounded-lg bg-foreground px-3 py-1.5 text-background text-sm hover:cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Continue
                </button>
              ) : null}
            </StepperContent>
            {number < steps.length ? <StepperSeparator /> : null}
          </StepperItem>
        );
      })}
    </Stepper>
  );
}

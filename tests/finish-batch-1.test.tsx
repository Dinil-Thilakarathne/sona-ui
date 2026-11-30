import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  Stepper,
  StepperContent,
  StepperIndicator,
  StepperItem,
  StepperNav,
  StepperTitle,
  StepperTrigger,
} from "@/registry/sonaui/stepper/stepper";

afterEach(cleanup);

describe("stepper", () => {
  function Demo({
    forceMount = false,
    keepMounted = false,
  }: {
    forceMount?: boolean;
    keepMounted?: boolean;
  }) {
    return (
      <Stepper defaultValue={1}>
        <StepperNav>
          {[1, 2].map((step) => (
            <StepperItem key={step} step={step}>
              <StepperTrigger>
                <StepperIndicator>{step}</StepperIndicator>
                <StepperTitle>Step {step}</StepperTitle>
              </StepperTrigger>
            </StepperItem>
          ))}
        </StepperNav>
        <StepperContent value={1}>One</StepperContent>
        <StepperContent
          value={2}
          forceMount={forceMount}
          keepMounted={keepMounted}
        >
          Two
        </StepperContent>
      </Stepper>
    );
  }

  it("marks the active trigger with aria-current, not as a toggle", () => {
    render(<Demo />);
    const trigger = screen.getByRole("button", { name: /Step 1/ });
    expect(trigger.getAttribute("aria-current")).toBe("step");
    expect(trigger.hasAttribute("aria-pressed")).toBe(false);
  });

  it("keeps force-mounted content visible whichever step is active", () => {
    render(<Demo forceMount />);
    // forceMount means always shown: the manual install guide relies on it.
    const inactive = screen.getByText("Two", { selector: "div" });
    expect(inactive.hasAttribute("hidden")).toBe(false);
  });

  it("hides inactive content that is only kept mounted", () => {
    render(<Demo keepMounted />);
    const inactive = screen.getByText("Two", { selector: "div" });
    expect(inactive.hasAttribute("hidden")).toBe(true);
    expect(screen.getByText("One").hasAttribute("hidden")).toBe(false);
  });

  it("does not mount inactive content by default", () => {
    render(<Demo />);
    expect(screen.queryByText("Two")).toBeNull();
  });
});

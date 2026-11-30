import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import AnimatedCheckbox from "@/registry/sonaui/animated-checkbox/animated-checkbox";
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

describe("animated-checkbox", () => {
  it("toggles uncontrolled and reports changes", async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(
      <AnimatedCheckbox label="Updates" onCheckedChange={onCheckedChange} />,
    );
    const box = screen.getByRole("checkbox", { name: "Updates" });
    expect(box.getAttribute("aria-checked")).toBe("false");
    await user.click(box);
    expect(box.getAttribute("aria-checked")).toBe("true");
    expect(onCheckedChange.mock.calls[0][0]).toBe(true);
  });

  it("follows the controlled value", async () => {
    const user = userEvent.setup();
    render(<AnimatedCheckbox label="Updates" checked={false} />);
    const box = screen.getByRole("checkbox", { name: "Updates" });
    await user.click(box);
    expect(box.getAttribute("aria-checked")).toBe("false");
  });

  it("ignores clicks when disabled", async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(
      <AnimatedCheckbox
        label="Updates"
        disabled
        onCheckedChange={onCheckedChange}
      />,
    );
    await user.click(screen.getByRole("checkbox", { name: "Updates" }));
    expect(onCheckedChange).not.toHaveBeenCalled();
  });
});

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

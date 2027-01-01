import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { afterEach, describe, expect, it } from "vitest";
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

afterEach(cleanup);

function Flow({ statuses }: { statuses?: Record<number, "error"> }) {
  const [value, setValue] = useState(1);
  return (
    <Stepper
      layout="stacked"
      orientation="vertical"
      value={value}
      onValueChange={setValue}
    >
      {[1, 2, 3].map((step) => (
        <StepperItem key={step} step={step} status={statuses?.[step]}>
          <StepperTrigger>
            <StepperIndicator>{step}</StepperIndicator>
            <StepperTitle>Step {step}</StepperTitle>
          </StepperTrigger>
          <StepperSummary>
            <span>Summary {step}</span>
            <StepperEdit />
          </StepperSummary>
          <StepperContent>
            <p>Content {step}</p>
            {step < 3 ? (
              <button type="button" onClick={() => setValue(step + 1)}>
                Continue {step}
              </button>
            ) : null}
          </StepperContent>
          {step < 3 ? <StepperSeparator /> : null}
        </StepperItem>
      ))}
    </Stepper>
  );
}

const items = () =>
  [
    ...document.querySelectorAll<HTMLElement>(
      "[data-status][data-active], div[data-status]",
    ),
  ].filter(
    (node) => node.parentElement?.getAttribute("data-layout") === "stacked",
  );

describe("step handoff", () => {
  it("derives complete, active and upcoming from the active step", async () => {
    const user = userEvent.setup();
    render(<Flow />);
    expect(items().map((node) => node.dataset.status)).toEqual([
      "active",
      "upcoming",
      "upcoming",
    ]);
    await user.click(screen.getByRole("button", { name: "Continue 1" }));
    expect(items().map((node) => node.dataset.status)).toEqual([
      "complete",
      "active",
      "upcoming",
    ]);
  });

  it("collapses a finished step into its summary and opens the next", async () => {
    const user = userEvent.setup();
    render(<Flow />);
    expect(screen.getByText("Content 1")).toBeTruthy();
    expect(screen.queryByText("Summary 1")).toBeNull();
    expect(screen.queryByText("Content 2")).toBeNull();

    await user.click(screen.getByRole("button", { name: "Continue 1" }));

    expect(await screen.findByText("Summary 1")).toBeTruthy();
    expect(await screen.findByText("Content 2")).toBeTruthy();
    await waitFor(() => expect(screen.queryByText("Content 1")).toBeNull());
  });

  it("returns to a finished step through its explicit Edit control", async () => {
    const user = userEvent.setup();
    render(<Flow />);
    await user.click(screen.getByRole("button", { name: "Continue 1" }));
    await user.click(await screen.findByRole("button", { name: "Edit" }));
    expect(await screen.findByText("Content 1")).toBeTruthy();
    await waitFor(() => expect(screen.queryByText("Summary 1")).toBeNull());
  });

  it("moves focus into the new step when handed off from inside a step", async () => {
    const user = userEvent.setup();
    render(<Flow />);
    await user.click(screen.getByRole("button", { name: "Continue 1" }));
    await waitFor(() => {
      const active = document.activeElement as HTMLElement;
      expect(active.hasAttribute("data-stepper-content")).toBe(true);
      expect(active.textContent).toContain("Content 2");
    });
  });

  it("moves focus into the reopened step when Edit collapses its summary", async () => {
    const user = userEvent.setup();
    render(<Flow />);
    await user.click(screen.getByRole("button", { name: "Continue 1" }));
    await user.click(await screen.findByRole("button", { name: "Edit" }));
    await waitFor(() => {
      const active = document.activeElement as HTMLElement;
      expect(active.hasAttribute("data-stepper-content")).toBe(true);
      expect(active.textContent).toContain("Content 1");
    });
  });

  it("leaves focus on a trigger when a step is chosen from its trigger", async () => {
    const user = userEvent.setup();
    render(<Flow />);
    const trigger = screen.getByRole("button", { name: /Step 2/ });
    await user.click(trigger);
    expect(document.activeElement).toBe(trigger);
  });

  it("announces completed and error steps", async () => {
    const user = userEvent.setup();
    render(<Flow statuses={{ 3: "error" }} />);
    await user.click(screen.getByRole("button", { name: "Continue 1" }));
    expect(
      screen.getByRole("button", { name: /Step 1.*completed/ }),
    ).toBeTruthy();
    expect(
      screen.getByRole("button", { name: /Step 3.*has an error/ }),
    ).toBeTruthy();
  });

  it("draws a check for completed steps and fills the connector", async () => {
    const user = userEvent.setup();
    const { container } = render(<Flow />);
    expect(container.querySelector('[data-slot="stepper-check"]')).toBeNull();
    await user.click(screen.getByRole("button", { name: "Continue 1" }));
    expect(container.querySelector('[data-slot="stepper-check"]')).toBeTruthy();
    expect(container.querySelector("span[data-filled]")).toBeTruthy();
  });
});

import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  SearchSelect,
  SearchSelectContent,
  SearchSelectTrigger,
} from "@/registry/sonaui/search-select/search-select";

const reduced = vi.hoisted(() => ({ value: false }));

vi.mock("motion/react", async (original) => ({
  ...(await original<typeof import("motion/react")>()),
  useReducedMotion: () => reduced.value,
}));

const items = [
  { value: "colombo", label: "Colombo" },
  { value: "galle", label: "Galle" },
  { value: "gampaha", label: "Gampaha" },
  { value: "kandy", label: "Kandy", disabled: true },
];

const original = globalThis.matchMedia;

function setNarrow(narrow: boolean) {
  globalThis.matchMedia = ((query: string) => ({
    matches: narrow && query.includes("max-width"),
    media: query,
    onchange: null,
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
    dispatchEvent: () => false,
  })) as typeof matchMedia;
}

function setup(props: Partial<Parameters<typeof SearchSelect>[0]> = {}) {
  const onValueChange = vi.fn();
  const view = render(
    <SearchSelect items={items} onValueChange={onValueChange} {...props}>
      <SearchSelectTrigger placeholder="Pick one" />
      <SearchSelectContent searchPlaceholder="Search places" />
    </SearchSelect>,
  );
  return { onValueChange, ...view };
}

// the trigger and the search field both have the combobox role while the panel is open
const trigger = () =>
  screen
    .getAllByRole("combobox", { hidden: true })
    .find((element) => element.tagName === "BUTTON") as HTMLElement;
const input = () => screen.getByPlaceholderText("Search places");

beforeEach(() => {
  reduced.value = false;
  setNarrow(false);
});

afterEach(() => {
  cleanup();
  globalThis.matchMedia = original;
});

describe("search-select", () => {
  it("names the trigger from the placeholder unless a label is given", () => {
    setup();
    expect(trigger()).toHaveAccessibleName("Pick one");
    cleanup();
    render(
      <>
        <span id="where">Destination</span>
        <SearchSelect items={items}>
          <SearchSelectTrigger placeholder="Pick one" aria-labelledby="where" />
          <SearchSelectContent />
        </SearchSelect>
      </>,
    );
    expect(trigger()).toHaveAccessibleName("Destination");
  });

  it("shows the placeholder, then opens a panel with a search field", async () => {
    const user = userEvent.setup();
    setup();
    expect(screen.getByText("Pick one")).toBeInTheDocument();
    await user.click(screen.getByText("Pick one"));
    expect(
      await screen.findByPlaceholderText("Search places"),
    ).toBeInTheDocument();
    expect(await screen.findAllByRole("option")).toHaveLength(items.length);
  });

  it("filters while typing and shows the empty text when nothing matches", async () => {
    const user = userEvent.setup();
    setup();
    await user.click(screen.getByText("Pick one"));
    await user.type(await screen.findByPlaceholderText("Search places"), "ga");
    await waitFor(() =>
      expect(screen.getAllByRole("option").map((o) => o.textContent)).toEqual([
        "Galle",
        "Gampaha",
      ]),
    );
    await user.clear(input());
    await user.type(input(), "zzz");
    expect(await screen.findByText("No matches.")).toBeInTheDocument();
  });

  it("chooses with the arrow keys and Enter, and shows the label", async () => {
    const user = userEvent.setup();
    const { onValueChange } = setup();
    await user.click(screen.getByText("Pick one"));
    await user.type(await screen.findByPlaceholderText("Search places"), "ga");
    await user.keyboard("{ArrowDown}{Enter}");
    expect(onValueChange).toHaveBeenCalledWith("gampaha");
    await waitFor(() =>
      expect(screen.getByText("Gampaha")).toBeInTheDocument(),
    );
  });

  it("closes on Escape and returns focus to the trigger", async () => {
    const user = userEvent.setup();
    setup();
    await user.click(screen.getByText("Pick one"));
    await screen.findByPlaceholderText("Search places");
    await user.keyboard("{Escape}");
    await waitFor(() =>
      expect(
        screen.queryByPlaceholderText("Search places"),
      ).not.toBeInTheDocument(),
    );
    expect(trigger()).toHaveFocus();
  });

  it("starts each opening with an empty search", async () => {
    const user = userEvent.setup();
    setup();
    await user.click(screen.getByText("Pick one"));
    await user.type(await screen.findByPlaceholderText("Search places"), "kan");
    await user.keyboard("{Escape}");
    await waitFor(() =>
      expect(
        screen.queryByPlaceholderText("Search places"),
      ).not.toBeInTheDocument(),
    );
    await user.click(trigger());
    expect(await screen.findByPlaceholderText("Search places")).toHaveValue("");
    expect(await screen.findAllByRole("option")).toHaveLength(items.length);
  });

  it("does not choose a disabled item", async () => {
    const user = userEvent.setup();
    const { onValueChange } = setup();
    await user.click(screen.getByText("Pick one"));
    await user.click(await screen.findByRole("option", { name: "Kandy" }));
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("works controlled", async () => {
    const user = userEvent.setup();
    const { onValueChange, rerender } = setup({ value: "galle" });
    expect(screen.getByText("Galle")).toBeInTheDocument();
    await user.click(screen.getByText("Galle"));
    await user.click(await screen.findByRole("option", { name: "Colombo" }));
    expect(onValueChange).toHaveBeenCalledWith("colombo");
    // the parent has not accepted the change, so the label stays
    expect(screen.getByText("Galle")).toBeInTheDocument();
    rerender(
      <SearchSelect items={items} value="colombo" onValueChange={onValueChange}>
        <SearchSelectTrigger placeholder="Pick one" />
        <SearchSelectContent searchPlaceholder="Search places" />
      </SearchSelect>,
    );
    await waitFor(() =>
      expect(screen.getByText("Colombo")).toBeInTheDocument(),
    );
  });

  it("opens as a bottom sheet below the breakpoint", async () => {
    setNarrow(true);
    const user = userEvent.setup();
    setup();
    await user.click(screen.getByText("Pick one"));
    await screen.findByPlaceholderText("Search places");
    expect(document.querySelector('[class*="rounded-t-2xl"]')).not.toBeNull();
  });

  describe("bottom sheet", () => {
    it("is a modal dialog drawer holding the search field and options", async () => {
      setNarrow(true);
      const user = userEvent.setup();
      setup();
      await user.click(screen.getByText("Pick one"));
      const dialog = await screen.findByRole("dialog");
      expect(dialog).toContainElement(
        await screen.findByPlaceholderText("Search places"),
      );
      expect(await screen.findAllByRole("option")).toHaveLength(items.length);
    });

    it("filters, chooses with a click and closes", async () => {
      setNarrow(true);
      const user = userEvent.setup();
      const { onValueChange } = setup();
      await user.click(screen.getByText("Pick one"));
      await user.type(
        await screen.findByPlaceholderText("Search places"),
        "gal",
      );
      expect(await screen.findAllByRole("option")).toHaveLength(1);
      await user.click(screen.getByRole("option", { name: "Galle" }));
      expect(onValueChange).toHaveBeenCalledWith("galle");
      await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
      expect(screen.getByText("Galle")).toBeInTheDocument();
    });

    it("closes on Escape and returns focus to the trigger", async () => {
      setNarrow(true);
      const user = userEvent.setup();
      setup();
      await user.click(screen.getByText("Pick one"));
      await screen.findByRole("dialog");
      await user.keyboard("{Escape}");
      await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
      await waitFor(() => expect(trigger()).toHaveFocus());
    });

    it("reopens with an empty search", async () => {
      setNarrow(true);
      const user = userEvent.setup();
      setup();
      await user.click(screen.getByText("Pick one"));
      await user.type(
        await screen.findByPlaceholderText("Search places"),
        "kan",
      );
      await user.keyboard("{Escape}");
      await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
      await user.click(screen.getByText("Pick one"));
      expect(await screen.findByPlaceholderText("Search places")).toHaveValue(
        "",
      );
    });

    it("follows a controlled open state and reports changes", async () => {
      setNarrow(true);
      const onOpenChange = vi.fn();
      const user = userEvent.setup();
      const { rerender } = render(
        <SearchSelect items={items} open={false} onOpenChange={onOpenChange}>
          <SearchSelectTrigger placeholder="Pick one" />
          <SearchSelectContent searchPlaceholder="Search places" />
        </SearchSelect>,
      );
      await user.click(screen.getByText("Pick one"));
      expect(onOpenChange).toHaveBeenCalledWith(true);
      expect(screen.queryByRole("dialog")).toBeNull();
      rerender(
        <SearchSelect items={items} open onOpenChange={onOpenChange}>
          <SearchSelectTrigger placeholder="Pick one" />
          <SearchSelectContent searchPlaceholder="Search places" />
        </SearchSelect>,
      );
      expect(await screen.findByRole("dialog")).toBeInTheDocument();
    });

    it("does not open when disabled", async () => {
      setNarrow(true);
      const user = userEvent.setup();
      setup({ disabled: true });
      await user.click(screen.getByText("Pick one"));
      expect(screen.queryByRole("dialog")).toBeNull();
    });

    it("uses the popover again when the breakpoint is 0", async () => {
      setNarrow(true);
      const user = userEvent.setup();
      setup({ sheetBreakpoint: 0 });
      await user.click(screen.getByText("Pick one"));
      await screen.findByPlaceholderText("Search places");
      expect(document.querySelector('[class*="rounded-t-2xl"]')).toBeNull();
    });
  });

  it("keeps the popover on wide screens", async () => {
    const user = userEvent.setup();
    setup();
    await user.click(screen.getByText("Pick one"));
    await screen.findByPlaceholderText("Search places");
    expect(document.querySelector('[class*="rounded-t-2xl"]')).toBeNull();
  });

  it("drops scaling and sliding under reduced motion", async () => {
    reduced.value = true;
    const user = userEvent.setup();
    setup();
    await user.click(screen.getByText("Pick one"));
    const panel = (await screen.findByPlaceholderText("Search places")).closest(
      '[class*="duration-0"]',
    );
    expect(panel).not.toBeNull();
    expect(panel?.className).not.toContain("starting:scale-95");
  });

  it("follows fast typing and editing without errors, ending on the latest search", async () => {
    const errors = vi.spyOn(console, "error").mockImplementation(() => {});
    const user = userEvent.setup({ delay: null });
    setup();
    await user.click(screen.getByText("Pick one"));
    await user.type(
      await screen.findByPlaceholderText("Search places"),
      "ga{Backspace}{Backspace}ka",
    );
    await waitFor(() =>
      expect(screen.getAllByRole("option").map((o) => o.textContent)).toEqual([
        "Kandy",
      ]),
    );
    expect(errors).not.toHaveBeenCalled();
    errors.mockRestore();
  });

  it("can be reopened right after it closes, with the search cleared", async () => {
    const user = userEvent.setup();
    setup();
    await user.click(screen.getByText("Pick one"));
    await user.type(await screen.findByPlaceholderText("Search places"), "ga");
    await user.keyboard("{Escape}");
    await waitFor(() =>
      expect(
        screen.queryByPlaceholderText("Search places"),
      ).not.toBeInTheDocument(),
    );
    act(() => trigger().focus());
    await user.keyboard("{Enter}");
    expect(await screen.findByPlaceholderText("Search places")).toHaveValue("");
    await act(async () => new Promise((resolve) => setTimeout(resolve, 80)));
    expect(screen.getByPlaceholderText("Search places")).toBeInTheDocument();
  });
});

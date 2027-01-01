import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  ReorderList,
  ReorderListHandle,
  ReorderListItem,
} from "@/registry/sonaui/reorder-list/reorder-list";
import {
  RuleSentence,
  RuleSentenceChoice,
  RuleSentenceNumber,
  type RuleSentenceValue,
} from "@/registry/sonaui/rule-sentence/rule-sentence";
import {
  type SearchToken,
  SearchTokens,
} from "@/registry/sonaui/search-tokens/search-tokens";
import {
  SelectionToolbar,
  SelectionToolbarAction,
  SelectionToolbarBatch,
  SelectionToolbarBrowse,
} from "@/registry/sonaui/selection-toolbar/selection-toolbar";
import {
  SnapSheet,
  SnapSheetClose,
  SnapSheetContent,
  SnapSheetTrigger,
} from "@/registry/sonaui/snap-sheet/snap-sheet";

afterEach(cleanup);

describe("reorder list", () => {
  function Demo({ onCommit }: { onCommit?: (values: string[]) => void }) {
    const [order, setOrder] = useState(["a", "b", "c"]);
    return (
      <ReorderList
        aria-label="Tasks"
        values={order}
        onValuesChange={setOrder}
        onCommit={onCommit}
      >
        {order.map((id) => (
          <ReorderListItem key={id} value={id} label={id.toUpperCase()}>
            <ReorderListHandle />
            <span>{id}</span>
          </ReorderListItem>
        ))}
      </ReorderList>
    );
  }
  const order = () =>
    screen.getAllByRole("listitem").map((item) => item.textContent);

  it("lifts, moves and drops with the keyboard, committing once", async () => {
    const user = userEvent.setup();
    const onCommit = vi.fn();
    render(<Demo onCommit={onCommit} />);
    const handle = screen.getByRole("button", { name: "Reorder A" });
    handle.focus();
    await user.keyboard("{ArrowDown}");
    expect(order()).toEqual(["a", "b", "c"]);
    await user.keyboard(" {ArrowDown}{ArrowDown}{ArrowDown}");
    expect(order()).toEqual(["b", "c", "a"]);
    expect(document.activeElement).toBe(handle);
    expect(screen.getByText("A, position 3 of 3.")).toBeTruthy();
    expect(onCommit).not.toHaveBeenCalled();
    await user.keyboard(" ");
    expect(onCommit).toHaveBeenCalledTimes(1);
    expect(onCommit).toHaveBeenCalledWith(["b", "c", "a"]);
    expect(screen.getByText("A dropped, position 3 of 3.")).toBeTruthy();
  });

  it("returns the item on Escape without committing", async () => {
    const user = userEvent.setup();
    const onCommit = vi.fn();
    render(<Demo onCommit={onCommit} />);
    screen.getByRole("button", { name: "Reorder C" }).focus();
    await user.keyboard(" {Home}");
    expect(order()).toEqual(["c", "a", "b"]);
    await user.keyboard("{Escape}");
    expect(order()).toEqual(["a", "b", "c"]);
    expect(onCommit).not.toHaveBeenCalled();
  });
});

describe("selection toolbar", () => {
  function Demo() {
    const [count, setCount] = useState(0);
    return (
      <>
        <button type="button" onClick={() => setCount((value) => value + 1)}>
          Select
        </button>
        <SelectionToolbar count={count} onClear={() => setCount(0)}>
          <SelectionToolbarBrowse>
            <SelectionToolbarAction>Sort</SelectionToolbarAction>
          </SelectionToolbarBrowse>
          <SelectionToolbarBatch>
            <SelectionToolbarAction>Move</SelectionToolbarAction>
          </SelectionToolbarBatch>
        </SelectionToolbar>
      </>
    );
  }

  it("swaps browsing controls for batch controls and announces the count", async () => {
    const user = userEvent.setup();
    render(<Demo />);
    expect(screen.queryByRole("button", { name: "Move" })).toBeNull();
    await user.click(screen.getByRole("button", { name: "Select" }));
    expect(screen.getByRole("status").textContent).toBe("1 selected");
    expect(screen.getByRole("button", { name: "Move" })).toBeTruthy();
    await waitFor(() =>
      expect(screen.queryByRole("button", { name: "Sort" })).toBeNull(),
    );
    // Selecting must not pull focus away from the list.
    expect(document.activeElement?.textContent).toBe("Select");
  });

  it("clears with Escape and keeps focus in the toolbar", async () => {
    const user = userEvent.setup();
    render(<Demo />);
    await user.click(screen.getByRole("button", { name: "Select" }));
    screen.getByRole("button", { name: "Move" }).focus();
    await user.keyboard("{Escape}");
    expect(await screen.findByRole("button", { name: "Sort" })).toBeTruthy();
    expect(document.activeElement).toBe(screen.getByRole("group"));
  });
});

describe("search tokens", () => {
  const fields = [
    {
      id: "status",
      label: "Status",
      options: [
        { value: "open", label: "Open" },
        { value: "done", label: "Done" },
      ],
    },
    {
      id: "owner",
      label: "Owner",
      options: [
        { value: "maya", label: "Maya" },
        { value: "noah", label: "Noah" },
      ],
    },
  ];
  function Demo({
    initial = [],
    initialQuery = "",
    onTokens,
  }: {
    initial?: SearchToken[];
    initialQuery?: string;
    onTokens?: (tokens: SearchToken[]) => void;
  }) {
    const [tokens, setTokens] = useState(initial);
    const [query, setQuery] = useState(initialQuery);
    return (
      <SearchTokens
        fields={fields}
        tokens={tokens}
        onTokensChange={(next) => {
          setTokens(next);
          onTokens?.(next);
        }}
        query={query}
        onQueryChange={setQuery}
      />
    );
  }
  const input = () => screen.getByRole<HTMLInputElement>("combobox");

  it("turns a suggestion into a token and uses up the typed text", async () => {
    const user = userEvent.setup();
    const onTokens = vi.fn();
    render(<Demo onTokens={onTokens} />);
    await user.type(input(), "status do");
    const options = await screen.findAllByRole("option");
    expect(options.map((option) => option.textContent)).toEqual(["StatusDone"]);
    await user.click(options[0]);
    expect(onTokens).toHaveBeenLastCalledWith([
      { field: "status", value: "done" },
    ]);
    expect(input().value).toBe("");
  });

  it("keeps free text when the suggestions close", async () => {
    const user = userEvent.setup();
    render(
      <>
        <Demo />
        <button type="button">Elsewhere</button>
      </>,
    );
    await user.type(input(), "o");
    await screen.findAllByRole("option");
    await user.keyboard("{Escape}");
    await user.click(screen.getByText("Elsewhere"));
    expect(input().value).toBe("o");
  });

  it("edits a token without touching the query", async () => {
    const user = userEvent.setup();
    const onTokens = vi.fn();
    render(
      <Demo
        initial={[{ field: "owner", value: "maya" }]}
        initialQuery="slider"
        onTokens={onTokens}
      />,
    );
    await user.click(screen.getByRole("button", { name: /Owner: Maya. Edit/ }));
    await user.click(
      await screen.findByRole("menuitemradio", { name: "Noah" }),
    );
    expect(onTokens).toHaveBeenLastCalledWith([
      { field: "owner", value: "noah" },
    ]);
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
    expect(input().value).toBe("slider");
  });

  it("selects the last token on Backspace, then removes it", async () => {
    const user = userEvent.setup();
    const onTokens = vi.fn();
    render(
      <Demo
        initial={[
          { field: "status", value: "open" },
          { field: "owner", value: "maya" },
        ]}
        onTokens={onTokens}
      />,
    );
    input().focus();
    await user.keyboard("{Backspace}");
    expect(onTokens).not.toHaveBeenCalled();
    expect(document.activeElement?.textContent).toBe("OwnerMaya");
    await user.keyboard("{Backspace}");
    expect(onTokens).toHaveBeenLastCalledWith([
      { field: "status", value: "open" },
    ]);
    expect(document.activeElement?.textContent).toBe("StatusOpen");
    expect(screen.getByText("Owner: Maya removed.")).toBeTruthy();
  });
});

describe("snap sheet", () => {
  it("steps through its heights with the handle and closes", async () => {
    const user = userEvent.setup();
    const onSnapPointChange = vi.fn();
    render(
      <SnapSheet
        snapPoints={[0.3, 0.6, 1]}
        onSnapPointChange={onSnapPointChange}
      >
        <SnapSheetTrigger>Details</SnapSheetTrigger>
        <SnapSheetContent title="Harbour Café">
          <SnapSheetClose>Close</SnapSheetClose>
        </SnapSheetContent>
      </SnapSheet>,
    );
    await user.click(screen.getByRole("button", { name: "Details" }));
    expect(
      await screen.findByRole("dialog", { name: "Harbour Café" }),
    ).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Expand sheet" }));
    await user.click(screen.getByRole("button", { name: "Expand sheet" }));
    await user.click(screen.getByRole("button", { name: "Collapse sheet" }));
    expect(onSnapPointChange.mock.calls.map(([point]) => point)).toEqual([
      0.6, 1, 0.3,
    ]);
    await user.click(screen.getByRole("button", { name: "Close" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });
});

describe("rule sentence", () => {
  function Demo({ onRule }: { onRule?: (rule: RuleSentenceValue) => void }) {
    const [rule, setRule] = useState<RuleSentenceValue>({
      operator: "below",
      threshold: 10,
    });
    return (
      <RuleSentence
        value={rule}
        onValueChange={(next) => {
          setRule(next);
          onRule?.(next);
        }}
      >
        Notify me when stock{" "}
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
          max={50}
        />
      </RuleSentence>
    );
  }
  const phrase = () => screen.getByRole("button", { name: /Threshold/ });

  it("reads as a sentence and changes a phrase from its list", async () => {
    const user = userEvent.setup();
    const onRule = vi.fn();
    render(<Demo onRule={onRule} />);
    expect(screen.getByRole("group").textContent).toContain(
      "Notify me when stock falls below 10",
    );
    await user.click(screen.getByRole("combobox", { name: /Condition/ }));
    await user.click(
      await screen.findByRole("option", { name: "rises above" }),
    );
    expect(onRule).toHaveBeenLastCalledWith({
      operator: "above",
      threshold: 10,
    });
  });

  it("slides later words and resizes the fill by the same amount", async () => {
    // jsdom has no layout: give every item 10px a character, end to end.
    const items = () => [
      ...document.querySelectorAll<HTMLElement>("[data-rule-item]"),
    ];
    const size = (item: Element) => (item.textContent?.length ?? 0) * 10;
    const rect = vi
      .spyOn(HTMLElement.prototype, "getBoundingClientRect")
      .mockImplementation(function (this: HTMLElement) {
        const index = items().indexOf(this);
        const left = items()
          .slice(0, Math.max(0, index))
          .reduce((sum, item) => sum + size(item), 0);
        return new DOMRect(left, 0, index < 0 ? 0 : size(this), 32);
      });
    const calls: { element: Element; from: Keyframe }[] = [];
    const animate = vi.fn(function (this: Element, frames: Keyframe[]) {
      calls.push({ element: this, from: frames[0] });
      return { cancel: () => {} } as Animation;
    });
    const original = Element.prototype.animate;
    Element.prototype.animate =
      animate as unknown as typeof Element.prototype.animate;
    try {
      function Growing({ metric }: { metric: string }) {
        return (
          <RuleSentence value={{ metric }} onValueChange={() => {}}>
            When{" "}
            <RuleSentenceChoice
              name="metric"
              label="Measure"
              options={[
                { value: "a", label: "stock" },
                { value: "b", label: "reserved stock" },
              ]}
            />{" "}
            falls
          </RuleSentence>
        );
      }
      const { rerender } = render(<Growing metric="a" />);
      expect(calls).toHaveLength(0);
      rerender(<Growing metric="b" />);
      const fill = calls.find((call) =>
        call.element.hasAttribute("data-rule-fill"),
      );
      const word = calls.find((call) => call.element.textContent === "falls");
      expect(fill?.from.insetInlineEnd).toBe("90px");
      expect(word?.from.left).toBe("-90px");
    } finally {
      if (original) Element.prototype.animate = original;
      else Reflect.deleteProperty(Element.prototype, "animate");
      rect.mockRestore();
    }
  });

  it("commits a number with Enter and returns focus to the phrase", async () => {
    const user = userEvent.setup();
    const onRule = vi.fn();
    render(<Demo onRule={onRule} />);
    await user.click(phrase());
    expect(document.activeElement).toBe(screen.getByLabelText("Threshold"));
    await user.keyboard("25{Enter}");
    expect(onRule).toHaveBeenLastCalledWith({
      operator: "below",
      threshold: 25,
    });
    expect(document.activeElement).toBe(phrase());
  });

  it("holds an invalid number open with a message, and Escape restores it", async () => {
    const user = userEvent.setup();
    const onRule = vi.fn();
    render(<Demo onRule={onRule} />);
    await user.click(phrase());
    await user.keyboard("99{Enter}");
    expect(screen.getByRole("alert").textContent).toBe(
      "Enter a number from 1 to 50.",
    );
    expect(
      screen.getByLabelText("Threshold").getAttribute("aria-invalid"),
    ).toBe("true");
    await user.keyboard("{Escape}");
    expect(onRule).not.toHaveBeenCalled();
    expect(phrase().textContent).toBe("10");
    expect(screen.getByRole("alert").textContent).toBe("");
  });
});

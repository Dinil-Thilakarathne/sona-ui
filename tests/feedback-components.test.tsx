import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  SaveDock,
  type SaveDockStatus,
} from "@/registry/sonaui/save-dock/save-dock";
import {
  createToastManager,
  ToastProvider,
} from "@/registry/sonaui/toast/toast";
import {
  UploadSurface,
  type UploadSurfaceFile,
} from "@/registry/sonaui/upload-surface/upload-surface";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("toast", () => {
  it("shows a toast added outside React, runs its action and dismisses it", async () => {
    const user = userEvent.setup();
    const toastManager = createToastManager();
    const undo = vi.fn();
    render(<ToastProvider toastManager={toastManager}>app</ToastProvider>);
    act(() => {
      toastManager.add({
        title: "Archived",
        actionProps: { children: "Undo", onClick: undo },
      });
    });
    const region = screen.getByRole("region");
    expect(await within(region).findByText("Archived")).toBeTruthy();
    await user.click(within(region).getByRole("button", { name: "Undo" }));
    expect(undo).toHaveBeenCalledTimes(1);
    await user.click(within(region).getByRole("button", { name: "Dismiss" }));
    await waitFor(() =>
      expect(within(region).queryByText("Archived")).toBeNull(),
    );
  });

  it("updates one toast from loading to success", async () => {
    const toastManager = createToastManager();
    render(<ToastProvider toastManager={toastManager}>app</ToastProvider>);
    let finish = () => {};
    act(() => {
      toastManager.promise(
        new Promise<void>((resolve) => {
          finish = resolve;
        }),
        { loading: "Exporting", success: "Ready", error: "Failed" },
      );
    });
    await waitFor(() =>
      expect(
        document.querySelector('[data-slot="toast-loading"]'),
      ).toBeTruthy(),
    );
    await act(async () => finish());
    await waitFor(() =>
      expect(
        document.querySelector('[data-slot="toast-success"]'),
      ).toBeTruthy(),
    );
    expect(document.querySelector('[data-slot="toast-loading"]')).toBeNull();
  });
});

describe("save dock", () => {
  const dock = (status: SaveDockStatus, props = {}) => (
    <SaveDock
      status={status}
      onSave={() => {}}
      onDiscard={() => {}}
      {...props}
    />
  );

  it("is hidden while clean and offers save and discard when dirty", () => {
    const { rerender } = render(dock("clean"));
    expect(screen.queryByRole("button")).toBeNull();
    rerender(dock("dirty"));
    expect(screen.getByRole("button", { name: "Save" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Discard" })).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("Unsaved changes");
  });

  it("keeps focus on the button while saving and ignores repeat presses", async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();
    const { rerender } = render(dock("dirty", { onSave }));
    const save = screen.getByRole("button", { name: "Save" });
    await user.click(save);
    expect(onSave).toHaveBeenCalledTimes(1);
    rerender(dock("saving", { onSave }));
    expect(document.activeElement).toBe(save);
    expect(save.getAttribute("aria-disabled")).toBe("true");
    await user.click(save);
    expect(onSave).toHaveBeenCalledTimes(1);
  });

  it("offers a retry after an error", async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();
    render(dock("error", { onSave }));
    expect(screen.getByRole("status").textContent).toMatch(/still here/);
    await user.click(screen.getByRole("button", { name: "Try again" }));
    expect(onSave).toHaveBeenCalledTimes(1);
  });

  it("leaves after the confirmation and returns focus to the field", async () => {
    const user = userEvent.setup();
    const ui = (status: SaveDockStatus) => (
      <>
        <input aria-label="Name" />
        {dock(status, { savedDuration: 20 })}
      </>
    );
    const { rerender } = render(ui("dirty"));
    await user.click(screen.getByLabelText("Name"));
    await user.tab();
    expect(document.activeElement?.textContent).toBe("Discard");
    rerender(ui("clean"));
    expect(document.activeElement).toBe(screen.getByLabelText("Name"));
    rerender(ui("saved"));
    expect(screen.getByRole("status").textContent).toBe("Saved");
    await waitFor(() =>
      expect(screen.getByRole("status").textContent).toBe(""),
    );
  });
});

describe("upload surface", () => {
  const file = (name: string, type: string, size = 10) =>
    new File([new Uint8Array(size)], name, { type });
  const row = (
    id: string,
    status: UploadSurfaceFile["status"],
    extra = {},
  ): UploadSurfaceFile => ({
    id,
    name: `${id}.pdf`,
    size: 10,
    status,
    ...extra,
  });

  it("applies accept and maxSize to dropped files", () => {
    const onAdd = vi.fn();
    const onReject = vi.fn();
    const { container } = render(
      <UploadSurface
        files={[]}
        accept="image/*,.pdf"
        maxSize={100}
        onAdd={onAdd}
        onReject={onReject}
        onRemove={() => {}}
      />,
    );
    const good = [file("a.png", "image/png"), file("b.PDF", "")];
    const wrong = file("c.txt", "text/plain");
    const big = file("d.png", "image/png", 101);
    fireEvent.drop(container.firstElementChild as Element, {
      dataTransfer: { types: ["Files"], files: [...good, wrong, big] },
    });
    expect(onAdd).toHaveBeenCalledWith(good);
    expect(onReject).toHaveBeenCalledWith([
      { file: wrong, reason: "type" },
      { file: big, reason: "size" },
    ]);
    expect(screen.getByRole("status").textContent).toBe(
      "2 files added. 2 files not accepted.",
    );
  });

  it("stays highlighted while the pointer crosses its children", () => {
    const { container } = render(
      <UploadSurface files={[]} onAdd={() => {}} onRemove={() => {}} />,
    );
    const surface = container.firstElementChild as HTMLElement;
    const dataTransfer = { types: ["Files"], files: [] };
    fireEvent.dragEnter(surface, { dataTransfer });
    fireEvent.dragEnter(screen.getByRole("button"), { dataTransfer });
    fireEvent.dragLeave(surface, { dataTransfer });
    expect(surface.dataset.over).toBe("true");
    fireEvent.dragLeave(surface, { dataTransfer });
    expect(surface.dataset.over).toBeUndefined();
  });

  it("retries a failed file and announces outcomes, not percentages", async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();
    const ui = (files: UploadSurfaceFile[]) => (
      <UploadSurface
        files={files}
        onAdd={() => {}}
        onRemove={() => {}}
        onRetry={onRetry}
      />
    );
    const { rerender } = render(ui([row("a", "uploading", { progress: 10 })]));
    rerender(ui([row("a", "uploading", { progress: 60 })]));
    expect(screen.getByRole("status").textContent).toBe("");
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe(
      "60",
    );
    rerender(ui([row("a", "error", { error: "Connection lost" })]));
    expect(screen.getByRole("status").textContent).toBe(
      "a.pdf failed. Connection lost",
    );
    await user.click(screen.getByRole("button", { name: "Retry a.pdf" }));
    expect(onRetry).toHaveBeenCalledWith("a");
  });

  it("moves focus to a neighbour, then to the picker, as files are removed", async () => {
    const user = userEvent.setup();
    function Demo() {
      const [files, setFiles] = useState([row("a", "done"), row("b", "done")]);
      return (
        <UploadSurface
          files={files}
          onAdd={() => {}}
          onRemove={(id) =>
            setFiles((current) => current.filter((item) => item.id !== id))
          }
        />
      );
    }
    render(<Demo />);
    await user.click(screen.getByRole("button", { name: "Remove a.pdf" }));
    const next = screen.getByRole("button", { name: "Remove b.pdf" });
    expect(document.activeElement).toBe(next);
    await waitFor(() =>
      expect(screen.queryByRole("button", { name: "Remove a.pdf" })).toBeNull(),
    );
    await user.click(next);
    expect(document.activeElement?.textContent).toMatch(/files/);
  });
});

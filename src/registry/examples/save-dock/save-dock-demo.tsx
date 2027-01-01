"use client";

import { useId, useState } from "react";

import {
  SaveDock,
  type SaveDockStatus,
} from "@/registry/sonaui/save-dock/save-dock";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function SaveDockDemo({
  failFirst = true,
  savedDuration,
}: {
  failFirst?: boolean;
  savedDuration?: number;
}) {
  const id = useId();
  const [saved, setSaved] = useState("Harbour Lamp");
  const [draft, setDraft] = useState(saved);
  const [phase, setPhase] = useState<Exclude<SaveDockStatus, "dirty">>("clean");
  const [attempts, setAttempts] = useState(0);
  const status =
    phase === "clean" || phase === "saved"
      ? draft === saved
        ? phase
        : "dirty"
      : phase;

  const save = async () => {
    setPhase("saving");
    await wait(1200);
    // The first save fails, so the recovery path is visible.
    if (failFirst && attempts === 0) {
      setAttempts(1);
      setPhase("error");
      return;
    }
    setSaved(draft);
    setPhase("saved");
  };

  return (
    <div className="relative flex h-64 w-96 max-w-full flex-col gap-2 overflow-hidden rounded-2xl border border-border bg-card p-5">
      <label htmlFor={id} className="text-muted-foreground text-xs">
        Product name
      </label>
      <input
        id={id}
        value={draft}
        readOnly={phase === "saving"}
        onChange={(event) => {
          setDraft(event.target.value);
          setPhase("clean");
        }}
        className="h-10 rounded-lg border border-input bg-background px-3 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm"
      />
      <p className="text-muted-foreground text-xs">
        {failFirst
          ? "Edit the name, then save. The first attempt fails on purpose."
          : "Edit the name, then save."}
      </p>
      <SaveDock
        position="absolute"
        status={status}
        savedDuration={savedDuration}
        onSave={save}
        onDiscard={() => {
          setDraft(saved);
          setPhase("clean");
        }}
      />
    </div>
  );
}

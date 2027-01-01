"use client";

import { useEffect, useRef, useState } from "react";

import {
  UploadSurface,
  type UploadSurfaceFile,
} from "@/registry/sonaui/upload-surface/upload-surface";

/** Simulates uploads. The second file of a batch fails once, then succeeds. */
export default function UploadSurfaceDemo({
  multiple,
  disabled,
}: {
  multiple?: boolean;
  disabled?: boolean;
}) {
  const [files, setFiles] = useState<UploadSurfaceFile[]>([]);
  const timers = useRef(new Map<string, ReturnType<typeof setInterval>>());

  useEffect(() => {
    const running = timers.current;
    return () => running.forEach((timer) => void clearInterval(timer));
  }, []);

  const stop = (id: string) => {
    clearInterval(timers.current.get(id));
    timers.current.delete(id);
  };

  const patch = (id: string, change: Partial<UploadSurfaceFile>) =>
    setFiles((current) =>
      current.map((file) => (file.id === id ? { ...file, ...change } : file)),
    );

  const upload = (id: string, failAt?: number) => {
    let progress = 0;
    patch(id, { status: "uploading", progress, error: undefined });
    timers.current.set(
      id,
      setInterval(() => {
        progress += 8;
        if (failAt !== undefined && progress >= failAt) {
          stop(id);
          patch(id, { status: "error", error: "Connection lost" });
        } else if (progress >= 100) {
          stop(id);
          patch(id, { status: "done", progress: 100 });
        } else patch(id, { progress });
      }, 160),
    );
  };

  return (
    <div className="w-88 max-w-full">
      <UploadSurface
        files={files}
        multiple={multiple}
        disabled={disabled}
        onAdd={(added) => {
          const next = added.map((file) => ({
            id: crypto.randomUUID(),
            name: file.name,
            size: file.size,
            status: "queued" as const,
          }));
          setFiles((current) => [...current, ...next]);
          next.forEach((file, index) => {
            upload(file.id, index === 1 ? 56 : undefined);
          });
        }}
        onRemove={(id) => {
          stop(id);
          setFiles((current) => current.filter((file) => file.id !== id));
        }}
        onRetry={(id) => upload(id)}
      />
    </div>
  );
}

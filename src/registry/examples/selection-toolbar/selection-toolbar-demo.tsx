"use client";

import { Download, FolderInput, Trash2, Upload } from "lucide-react";
import { useState } from "react";

import {
  SelectionToolbar,
  SelectionToolbarAction,
  SelectionToolbarBatch,
  SelectionToolbarBrowse,
} from "@/registry/sonaui/selection-toolbar/selection-toolbar";

const initialFiles = [
  { name: "Brand guidelines.pdf", size: "4.2 MB" },
  { name: "Launch film.mp4", size: "86 MB" },
  { name: "Icon set.svg", size: "120 KB" },
  { name: "Release notes.md", size: "8 KB" },
];

export default function SelectionToolbarDemo() {
  const [files, setFiles] = useState(initialFiles);
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (name: string) =>
    setSelected((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name],
    );

  return (
    <div className="flex w-96 max-w-full flex-col gap-2">
      <SelectionToolbar
        count={selected.length}
        onClear={() => setSelected([])}
        aria-label="File actions"
      >
        <SelectionToolbarBrowse>
          <span className="px-2 font-medium">Files</span>
          <span className="ml-auto flex items-center gap-1">
            <SelectionToolbarAction onClick={() => setFiles(initialFiles)}>
              <Upload aria-hidden="true" />
              Reset
            </SelectionToolbarAction>
            <SelectionToolbarAction sharedId="download" aria-label="Download">
              <Download aria-hidden="true" />
            </SelectionToolbarAction>
          </span>
        </SelectionToolbarBrowse>
        <SelectionToolbarBatch>
          <SelectionToolbarAction sharedId="download" aria-label="Download">
            <Download aria-hidden="true" />
          </SelectionToolbarAction>
          <SelectionToolbarAction aria-label="Move">
            <FolderInput aria-hidden="true" />
          </SelectionToolbarAction>
          <SelectionToolbarAction
            aria-label="Delete"
            variant="destructive"
            onClick={() => {
              setFiles((current) =>
                current.filter((file) => !selected.includes(file.name)),
              );
              setSelected([]);
            }}
          >
            <Trash2 aria-hidden="true" />
          </SelectionToolbarAction>
        </SelectionToolbarBatch>
      </SelectionToolbar>
      <ul className="flex flex-col">
        {files.map((file) => (
          <li key={file.name}>
            <label className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm hover:cursor-pointer hover:bg-accent">
              <input
                type="checkbox"
                checked={selected.includes(file.name)}
                onChange={() => toggle(file.name)}
                className="size-4 accent-primary"
              />
              <span className="min-w-0 flex-1 truncate">{file.name}</span>
              <span className="text-muted-foreground text-xs">{file.size}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

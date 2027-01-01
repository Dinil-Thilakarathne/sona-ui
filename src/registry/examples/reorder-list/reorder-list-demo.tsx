"use client";

import { useState } from "react";

import {
  ReorderList,
  ReorderListHandle,
  ReorderListItem,
} from "@/registry/sonaui/reorder-list/reorder-list";

const tasks: Record<string, { title: string; meta: string }> = {
  brief: { title: "Agree the brief", meta: "Maya" },
  prototype: { title: "Prototype the motion", meta: "Noah" },
  review: { title: "Accessibility review", meta: "Ava" },
  ship: { title: "Write release notes", meta: "Sam" },
};

export default function ReorderListDemo() {
  const [order, setOrder] = useState(Object.keys(tasks));

  return (
    <ReorderList
      aria-label="Task priority"
      values={order}
      onValuesChange={setOrder}
      className="w-72 max-w-full"
    >
      {order.map((id) => (
        <ReorderListItem key={id} value={id} label={tasks[id].title}>
          <ReorderListHandle />
          <span className="min-w-0 flex-1 truncate">{tasks[id].title}</span>
          <span className="pr-2 text-muted-foreground text-xs">
            {tasks[id].meta}
          </span>
        </ReorderListItem>
      ))}
    </ReorderList>
  );
}

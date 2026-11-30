"use client";

import { Archive } from "lucide-react";
import { useState } from "react";

import SwipeActionRow from "@/registry/sonaui/swipe-action-row/swipe-action-row";

const initialMessages = [
  { id: 1, sender: "Maya Chen", subject: "Reviewing the motion pass" },
  { id: 2, sender: "Noah Williams", subject: "Updated project timeline" },
  { id: 3, sender: "Ava Patel", subject: "Notes from yesterday" },
];

export default function SwipeActionRowUndo() {
  const [messages, setMessages] = useState(initialMessages);
  const [archived, setArchived] = useState<number[]>([]);

  const archive = (id: number) => setArchived((ids) => [...ids, id]);
  const undo = (id: number) =>
    setArchived((ids) => ids.filter((value) => value !== id));
  const finalize = (id: number) => {
    setMessages((current) => current.filter((message) => message.id !== id));
    undo(id);
  };

  return (
    <div className="w-full max-w-md overflow-clip rounded-2xl border border-border bg-background">
      <SwipeActionRow.Root render={<div className="divide-y divide-border" />}>
        {messages.map((message) => (
          <SwipeActionRow.Slot
            key={message.id}
            removed={archived.includes(message.id)}
            onRemovalFinal={() => finalize(message.id)}
            undo={
              <>
                <span>Archived “{message.subject}”</span>
                <SwipeActionRow.Undo onClick={() => undo(message.id)} />
              </>
            }
          >
            <SwipeActionRow.Item closeOnScroll>
              <SwipeActionRow.Actions side="left">
                <SwipeActionRow.Action
                  fullSwipe
                  className="bg-sky-600 text-white"
                  onClick={() => archive(message.id)}
                >
                  <Archive />
                  Archive
                </SwipeActionRow.Action>
              </SwipeActionRow.Actions>
              <SwipeActionRow.Content>
                <div className="flex min-h-20 items-center gap-2 px-4">
                  <span className="flex min-w-0 flex-1 flex-col text-left">
                    <span className="font-medium text-sm">
                      {message.sender}
                    </span>
                    <span className="truncate text-muted-foreground text-sm">
                      {message.subject}
                    </span>
                  </span>
                  {/* The same action without a swipe, for keyboard and pointer users. */}
                  <button
                    type="button"
                    aria-label={`Archive ${message.subject}`}
                    onClick={() => archive(message.id)}
                    className="grid size-9 shrink-0 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground hover:cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Archive className="size-4" />
                  </button>
                </div>
              </SwipeActionRow.Content>
            </SwipeActionRow.Item>
          </SwipeActionRow.Slot>
        ))}
      </SwipeActionRow.Root>
      {messages.length === 0 ? (
        <p className="px-4 py-8 text-center text-muted-foreground text-sm">
          Inbox zero.
        </p>
      ) : null}
    </div>
  );
}

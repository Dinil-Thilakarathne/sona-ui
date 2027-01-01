"use client";

import {
  SnapSheet,
  SnapSheetClose,
  SnapSheetContent,
  SnapSheetTrigger,
} from "@/registry/sonaui/snap-sheet/snap-sheet";

const hours = [
  ["Monday", "Closed"],
  ["Tuesday", "08:00 – 17:00"],
  ["Wednesday", "08:00 – 17:00"],
  ["Thursday", "08:00 – 17:00"],
  ["Friday", "08:00 – 21:00"],
  ["Saturday", "09:00 – 21:00"],
  ["Sunday", "09:00 – 15:00"],
];

const notes = [
  "Step-free entrance on Shore Street.",
  "Dogs are welcome at the outside tables.",
  "The kitchen closes an hour before the café.",
  "Large groups can book the back room by phone.",
];

export default function SnapSheetDemo({ modal }: { modal?: boolean }) {
  return (
    <SnapSheet modal={modal}>
      <SnapSheetTrigger>View place details</SnapSheetTrigger>
      <SnapSheetContent
        title="Harbour Café"
        description="Open until 17:00 · 4 minutes away"
      >
        <div className="flex flex-col gap-6 text-sm">
          <dl className="flex flex-col divide-y divide-border/60">
            {hours.map(([day, time]) => (
              <div key={day} className="flex justify-between py-2.5">
                <dt>{day}</dt>
                <dd className="text-muted-foreground tabular-nums">{time}</dd>
              </div>
            ))}
          </dl>
          <section className="flex flex-col gap-2">
            <h3 className="font-medium">Good to know</h3>
            {notes.map((note) => (
              <p
                key={note}
                className="rounded-xl bg-secondary p-4 text-secondary-foreground"
              >
                {note}
              </p>
            ))}
          </section>
          <SnapSheetClose>Close</SnapSheetClose>
        </div>
      </SnapSheetContent>
    </SnapSheet>
  );
}

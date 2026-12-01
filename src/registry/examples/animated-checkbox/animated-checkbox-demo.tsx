"use client";

import AnimatedCheckbox from "@/registry/sonaui/animated-checkbox/animated-checkbox";

export default function AnimatedCheckboxDemo() {
  return (
    <div className="flex flex-col gap-3">
      <AnimatedCheckbox label="Send product updates" defaultChecked />
      <AnimatedCheckbox label="Share usage data" />
      <AnimatedCheckbox label="Unavailable option" disabled />
    </div>
  );
}

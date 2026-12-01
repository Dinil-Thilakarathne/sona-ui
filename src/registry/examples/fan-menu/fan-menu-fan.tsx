"use client";

import FanMenu from "@/registry/sonaui/fan-menu/fan-menu";

const ITEMS = [
  { label: "Music", width: 164 },
  { label: "Video", width: 160 },
  { label: "Image", width: 156 },
  { label: "Learning", width: 180 },
  { label: "Document", width: 196 },
];

export default function FanMenuFan() {
  return <FanMenu layout="fan" label="fan menu" items={ITEMS} />;
}

"use client";

import { exampleRegistry } from "@/registry";
import { componentShowcaseCardPreviews } from "./component-showcase-card-previews";

export function ComponentShowcaseRegistryPreview({ slug }: { slug: string }) {
  const CardPreview = componentShowcaseCardPreviews[slug];
  if (CardPreview) return <CardPreview />;

  const example = exampleRegistry[slug]?.at(-1);

  if (!example) {
    return (
      <span className="text-xs text-muted-foreground">Preview coming soon</span>
    );
  }

  const Example = example.component;

  return <Example />;
}

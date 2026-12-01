import { exampleRegistry } from "@/registry/index";
import ComponentPreview from "./component-preview";

interface Props {
  name: string;
  component?: string;
}

export function ComponentPreviewServer({ name, component }: Props) {
  // If component is provided, look it up in the registry
  if (component && name) {
    const examples = exampleRegistry[component];
    const example = examples?.find((e) => e.name === name);

    if (!example) {
      return (
        <div className="text-muted-foreground text-sm">
          Example <code className="px-1 py-0.5 bg-muted rounded">{name}</code>{" "}
          not found in registry for component{" "}
          <code className="px-1 py-0.5 bg-muted rounded">{component}</code>.
        </div>
      );
    }

    const isTunablePreview = component !== "code-block" && name === "default";

    return (
      <ComponentPreview
        component={<example.component />}
        code={example.code}
        tunableComponent={isTunablePreview ? component : undefined}
        recordingPreview={name === "default"}
        showPreviewControls={component !== "code-block"}
      />
    );
  }

  return (
    <div className="text-muted-foreground text-sm">
      Invalid props provided to ComponentPreview.
    </div>
  );
}

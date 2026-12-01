import CodeBlock from "@/registry/sonaui/code-block/code-block";

export default function CodeBlockDiffExample() {
  return (
    <CodeBlock
      language="ts"
      filename="theme.ts"
      showDiff
      code={` export const theme = {\n-  accent: "sky",\n-  radius: "0.5rem",\n+  accent: "violet",\n+  radius: "0.75rem",\n };`}
    />
  );
}

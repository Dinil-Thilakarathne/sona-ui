import CodeBlock from "@/registry/sonaui/code-block/code-block";

export default function CodeBlockHighlightExample() {
  return (
    <CodeBlock
      language="tsx"
      filename="save-button.tsx"
      showLineNumbers
      highlightLines="4-7"
      code={`type SaveButtonProps = {\n  pending?: boolean;\n};\n\nexport function SaveButton({ pending }: SaveButtonProps) {\n  return <button disabled={pending}>{pending ? "Saving…" : "Save"}</button>;\n}`}
    />
  );
}

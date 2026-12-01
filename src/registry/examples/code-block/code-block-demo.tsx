import CodeBlock from "@/registry/sonaui/code-block/code-block";

export default function CodeBlockExample() {
  return (
    <CodeBlock
      defaultValue="typescript"
      files={[
        {
          id: "typescript",
          label: "TypeScript",
          language: "tsx",
          code: `export function greet(name: string) {\n  return "Hello, " + name;\n}`,
          showLineNumbers: true,
        },
        {
          id: "javascript",
          label: "JavaScript",
          language: "jsx",
          code: `export function greet(name) {\n  return "Hello, " + name;\n}`,
          showLineNumbers: true,
        },
      ]}
    />
  );
}

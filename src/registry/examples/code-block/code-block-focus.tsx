import CodeBlock from "@/registry/sonaui/code-block/code-block";

export default function CodeBlockFocusExample() {
  return (
    <CodeBlock
      language="ts"
      filename="format-price.ts"
      focusLines="4"
      code={`export function formatPrice(amount: number, currency = "USD") {\n  const formatter = new Intl.NumberFormat("en-US", {\n    style: "currency",\n    currency,\n  });\n\n  return formatter.format(amount);\n}`}
    />
  );
}

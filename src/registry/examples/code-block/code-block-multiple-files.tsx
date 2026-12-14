import CodeBlock from "@/registry/sonaui/code-block/code-block";

export default function CodeBlockMultipleFilesExample() {
  return (
    <CodeBlock
      defaultValue="user-menu"
      files={[
        {
          id: "user-menu",
          label: "user-menu.tsx",
          language: "tsx",
          showLineNumbers: true,
          code: `import type { UserMenuProps } from "./user-menu.types";

export function UserMenu({ user }: UserMenuProps) {
  return <button className="user-menu">{user.name}</button>;
}`,
        },
        {
          id: "types",
          label: "user-menu.types.ts",
          language: "ts",
          showLineNumbers: true,
          code: `export type UserMenuProps = {
  user: {
    name: string;
  };
};`,
        },
        {
          id: "styles",
          label: "user-menu.css",
          language: "css",
          showLineNumbers: true,
          code: `.user-menu {
  border-radius: 0.5rem;
  padding: 0.5rem 0.75rem;
}`,
        },
      ]}
    />
  );
}

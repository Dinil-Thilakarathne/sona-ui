import fs from "node:fs";
import path from "node:path";

/**
 * Copy-and-use check. For every registry item, install only the item and its
 * declared registryDependencies, then verify that each `@/` import resolves to
 * a file in that closure and each bare import is a declared dependency.
 * Catches missing registryDependencies/dependencies that a whole-registry
 * install would hide.
 */

type Payload = {
  name: string;
  dependencies?: string[];
  registryDependencies?: string[];
  cssVars?: { theme?: Record<string, string> };
  files: Array<{ content: string; target: string }>;
};

const payloadRoot = path.join(process.cwd(), "public/r");
const ALWAYS_AVAILABLE = new Set(["react", "react-dom", "next"]);

const payloads = new Map<string, Payload>();
for (const file of fs.readdirSync(payloadRoot)) {
  if (!file.endsWith(".json") || file === "registry.json") continue;
  const payload = JSON.parse(
    fs.readFileSync(path.join(payloadRoot, file), "utf8"),
  ) as Payload;
  payloads.set(payload.name, payload);
}

function toModulePath(target: string) {
  const mapped = target
    .replace(/^@ui\//, "components/ui/")
    .replace(/^@components\//, "components/")
    .replace(/^@lib\//, "lib/")
    .replace(/^@hooks\//, "hooks/");
  return `@/${mapped}`.replace(/\.(tsx?|css)$/, (ext) =>
    ext === ".css" ? ".css" : "",
  );
}

function packageName(specifier: string) {
  const parts = specifier.split("/");
  return specifier.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0];
}

function closure(name: string, seen = new Set<string>()) {
  if (seen.has(name)) return seen;
  seen.add(name);
  for (const dep of payloads.get(name)?.registryDependencies ?? []) {
    closure(dep.replace(/^@sona-ui\//, ""), seen);
  }
  return seen;
}

const importPattern =
  /(?:import|export)\s+(?:type\s+)?(?:[^'";]*?\s+from\s+)?["']([^"']+)["']/g;

const problems: string[] = [];

// Custom properties a copied component may rely on without defining itself:
// the standard shadcn tokens, anything sona-theme adds, Tailwind-generated
// `--color-*`/`--radius-*` variables, and variables injected by Base UI.
const STANDARD_TOKENS = new Set([
  "background",
  "foreground",
  "card",
  "card-foreground",
  "popover",
  "popover-foreground",
  "primary",
  "primary-foreground",
  "secondary",
  "secondary-foreground",
  "muted",
  "muted-foreground",
  "accent",
  "accent-foreground",
  "destructive",
  "destructive-foreground",
  "border",
  "input",
  "ring",
  "radius",
]);
const themeTokens = new Set<string>();
for (const key of Object.keys(
  payloads.get("sona-theme")?.cssVars?.theme ?? {},
)) {
  themeTokens.add(key);
}
const INJECTED_PREFIXES = [
  "--color-",
  "--radius",
  "--font-",
  "--tw-",
  "--accordion-",
  "--transform-origin",
  "--popup-",
  "--anchor-",
  "--available-",
  "--positioner-",
  "--sona-",
  "--ease-",
];

function undefinedVariables(content: string) {
  const defined = new Set(
    [...content.matchAll(/["']?(--[a-zA-Z0-9-]+)["']?\s*:/g)].map((m) => m[1]),
  );
  const missing = new Set<string>();
  for (const match of content.matchAll(/var\((--[a-zA-Z0-9-]+)\s*([,)])/g)) {
    const name = match[1];
    if (match[2] === ",") continue; // has a fallback
    if (defined.has(name)) continue;
    if (STANDARD_TOKENS.has(name.slice(2)) || themeTokens.has(name.slice(2)))
      continue;
    if (INJECTED_PREFIXES.some((prefix) => name.startsWith(prefix))) continue;
    missing.add(name);
  }
  return missing;
}

for (const [name, payload] of payloads) {
  const members = [...closure(name)].map((member) => payloads.get(member));
  const provided = new Set<string>();
  const declared = new Set<string>(ALWAYS_AVAILABLE);
  for (const member of members) {
    for (const file of member?.files ?? [])
      provided.add(toModulePath(file.target));
    for (const dep of member?.dependencies ?? [])
      declared.add(packageName(dep));
  }

  for (const file of payload.files) {
    if (/\.(tsx|css)$/.test(file.target)) {
      for (const variable of undefinedVariables(file.content)) {
        problems.push(
          `${name}: ${file.target} reads ${variable} with no fallback and no definition in sona-theme or the standard shadcn tokens`,
        );
      }
    }
    if (!/\.(tsx?|jsx?)$/.test(file.target)) continue;
    for (const match of file.content.matchAll(importPattern)) {
      const specifier = match[1];
      if (specifier.startsWith(".")) continue;
      if (specifier.startsWith("@/")) {
        const module = specifier.replace(/\.(css)$/, ".css");
        if (!provided.has(module) && !provided.has(`${module}/index`)) {
          problems.push(
            `${name}: ${file.target} imports ${specifier}, which is not in its registryDependencies closure`,
          );
        }
        continue;
      }
      if (specifier.startsWith("node:")) continue;
      if (!declared.has(packageName(specifier))) {
        problems.push(
          `${name}: ${file.target} imports "${specifier}", which is not a declared dependency`,
        );
      }
    }
  }
}

if (problems.length > 0) {
  console.error(problems.join("\n"));
  console.error(`\n${problems.length} copy-and-use problem(s) found.`);
  process.exit(1);
}
console.log(`Registry closure check passed for ${payloads.size} items.`);

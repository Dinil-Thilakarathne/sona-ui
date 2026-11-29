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

import { mkdirSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const pkg = require("../package.json");
mkdirSync("artifacts", { recursive: true });
const [packed] = JSON.parse(
  execFileSync("npm", ["pack", "--json", "--pack-destination", "artifacts"], {
    encoding: "utf8",
  }),
);
const paths = packed.files.map((f) => f.path);
for (const file of [
  "README.md",
  "LICENSE",
  "CHANGELOG.md",
  "dist/index.js",
  "dist/index.d.ts",
]) {
  if (!paths.includes(file)) throw Error("Missing " + file);
}
const allowed = new Set(Object.keys(pkg.peerDependencies));
for (const path of paths) {
  if (
    !/^(LICENSE|CHANGELOG\.md|README\.md|package\.json|dist\/[\w/-]+\.(js|d\.ts))$/.test(
      path,
    )
  )
    throw Error("Unexpected package file " + path);
  const text = readFileSync(path, "utf8");
  if (
    /BEGIN .*PRIVATE KEY|AKIA[0-9A-Z]{16}|AIza[\w-]{35}|npm_[\w]{30,}|EXPO_PUBLIC_|DATABASE_CONNECTION|api\.lintworks|\/Users\/|process\.env/.test(
      text,
    )
  )
    throw Error("Review possible sensitive content in " + path);
  if (!path.startsWith("dist/")) continue;
  if (
    /finserv|fintrack|redux|axios|expo-router|\/auth\/|subscription_plans/i.test(
      text,
    )
  )
    throw Error("Application reference in " + path);
  for (const match of text.matchAll(
    /(?:require\(|from |import\()["']([^"']+)/g,
  )) {
    const name = match[1];
    if (
      !name.startsWith(".") &&
      !allowed.has(name) &&
      name !== "react/jsx-runtime"
    )
      throw Error("Unexpected import " + name);
  }
}
console.log(
  packed.filename,
  packed.size,
  "bytes",
  paths.length,
  "files",
  packed.integrity,
);

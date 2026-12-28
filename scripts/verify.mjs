import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { readFileSync, realpathSync } from "node:fs";
import assert from "node:assert/strict";
import { resolve } from "node:path";
const pkg = JSON.parse(readFileSync("package.json"));
const tgz = resolve(
  "artifacts",
  pkg.name.replace("@", "").replace("/", "-") + "-" + pkg.version + ".tgz",
);
const run = (...args) =>
  execFileSync("npm", args, { cwd: "example", stdio: "inherit" });
run("ci", "--prefer-offline", "--no-audit", "--no-fund");
run("install", "--no-save", "--no-audit", "--no-fund", "--prefer-offline", tgz);
const host = createRequire(resolve("example/package.json"));
const entry = host.resolve(pkg.name);
assert.equal(
  realpathSync(entry),
  realpathSync(resolve("example/node_modules", pkg.name, "dist/index.js")),
);
const lib = createRequire(entry);
for (const dep of Object.keys(pkg.peerDependencies))
  assert.equal(lib.resolve(dep), host.resolve(dep));
for (const path of ["index.js", "index.d.ts"])
  assert.deepEqual(
    readFileSync(resolve("dist", path)),
    readFileSync(resolve("example/node_modules", pkg.name, "dist", path)),
  );
run("run", "typecheck");
run("run", "bundle");

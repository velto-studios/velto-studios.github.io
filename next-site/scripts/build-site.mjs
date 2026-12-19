// Build the Next.js site and copy the static export to this repo's root,
// which is what GitHub Pages serves for velto-studios.github.io.
// Usage: npm install (first time), then npm run build:site
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const siteDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const repoRoot = join(siteDir, "..");
const outDir = join(siteDir, "out");

const build = spawnSync(process.platform === "win32" ? "npm.cmd" : "npm", ["run", "build"], {
  cwd: siteDir,
  stdio: "inherit",
  shell: process.platform === "win32",
});
if (build.status !== 0) process.exit(build.status ?? 1);
if (!existsSync(join(outDir, "index.html"))) {
  console.error("out/index.html missing after build");
  process.exit(1);
}

// Replace previously exported root files, keep repo-only files
// (next-site/, assets source copies stay in next/ public/, .git*).
for (const name of ["_next", "index.html", "contact.html", "privacy.html", "404.html", "index.txt", "contact.txt", "privacy.txt"]) {
  const target = join(repoRoot, name);
  if (existsSync(target)) rmSync(target, { recursive: true, force: true });
}
cpSync(outDir, repoRoot, { recursive: true, force: true });
writeFileSync(join(repoRoot, ".nojekyll"), "");

// Serve /contact/ and /privacy/ as well as /contact and /privacy, so a trailing
// slash never lands on a 404.
for (const name of ["contact", "privacy"]) {
  const dir = join(repoRoot, name);
  mkdirSync(dir, { recursive: true });
  cpSync(join(repoRoot, `${name}.html`), join(dir, "index.html"));
}
console.log(`Published static export from ${outDir} to ${repoRoot}`);

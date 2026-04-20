#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const CORE_PKG = path.join(ROOT, "packages/core/package.json");

function fail(message) {
  console.error(message);
  process.exit(1);
}

function readJson(jsonPath) {
  try {
    return JSON.parse(fs.readFileSync(jsonPath, "utf8"));
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    fail(`Failed to read ${path.relative(ROOT, jsonPath)}: ${reason}`);
  }
}

function writeJson(jsonPath, value) {
  const nextContent = JSON.stringify(value, null, 2) + "\n";
  const tempPath = `${jsonPath}.tmp-${process.pid}`;

  try {
    JSON.parse(nextContent);
    fs.writeFileSync(tempPath, nextContent);
    fs.renameSync(tempPath, jsonPath);
  } catch (error) {
    try {
      if (fs.existsSync(tempPath)) {
        fs.unlinkSync(tempPath);
      }
    } catch {
      // Best-effort cleanup for a failed temp write.
    }

    const reason = error instanceof Error ? error.message : String(error);
    fail(`Failed to write ${path.relative(ROOT, jsonPath)}: ${reason}`);
  }
}

const core = readJson(CORE_PKG);
const version = core.version;

console.log(`Canonical version (from @json-render/core): ${version}`);

const packagesDir = path.join(ROOT, "packages");
let updated = 0;

for (const dir of fs.readdirSync(packagesDir)) {
  const pkgPath = path.join(packagesDir, dir, "package.json");
  if (!fs.existsSync(pkgPath)) continue;

  const pkg = readJson(pkgPath);
  if (!pkg.name || !pkg.name.startsWith("@json-render/")) continue;
  if (pkg.version === version) continue;

  console.log(`  ${pkg.name}: ${pkg.version} -> ${version}`);
  pkg.version = version;
  writeJson(pkgPath, pkg);
  updated++;
}

if (updated === 0) {
  console.log("All @json-render/* packages are already in sync.");
} else {
  console.log(`Updated ${updated} package(s).`);
}

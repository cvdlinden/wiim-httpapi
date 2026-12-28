// =======================================================
// This script syncs the version in package.json with the version in openapi.yaml.

import { readFile, writeFile } from "node:fs/promises";

const { version } = JSON.parse(await readFile("package.json", "utf8"));
const yaml = await readFile("openapi.yaml", "utf8");
const updated = yaml.replace(/^(\s*version:\s*).*/m, `$1${version}`);

if (updated !== yaml) {
  await writeFile("openapi.yaml", updated);
  console.log(`Synced openapi.yaml to v${version}`);
}

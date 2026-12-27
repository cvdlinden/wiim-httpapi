// =======================================================
// Build PDF from OpenAPI spec
// .Syntax: node scripts/build-pdf.mjs
// .Description: This script generates a PDF from the OpenAPI specification and saves it in the `docs/public` directory.
// It also cleans up any older versions of the PDF to ensure that only the latest version is available.
// .Note: Make sure you have installed the dependencies with 'npm install'.

import { readFile, writeFile, mkdir, readdir, unlink } from "node:fs/promises";
import { generatePdf } from "rapipdf/node";

console.log("Generating PDF from OpenAPI spec...");

// Read version number from package.json
const pkg = JSON.parse(await readFile("package.json", "utf8"));
const version = pkg.version;
const fileName = `wiim-httpapi-v${version}.pdf`;
const outputDir = "docs/public";

// Create the output directory, if it doesn't exist
await mkdir(outputDir, { recursive: true });

// Clean docs/public of older versions of the PDF to ensure that only the latest version is available
for (const file of await readdir(outputDir)) {
  if (file.startsWith("wiim-httpapi-v") && file.endsWith(".pdf")) {
    await unlink(`${outputDir}/${file}`);
  }
}

// Generate the PDF from the OpenAPI specification with the version number prominently displayed on the cover page and footer. 
// The PDF will include examples from the OpenAPI spec.
const pdf = await generatePdf("openapi.yaml", {
  coverTitle: `HTTP API Documentation`,
  footer: `Linkplay/WiiM HTTP API Documentation — v${version}`,
  schemaStyle: "tree",
  tocStyle: "path",
  sortTags: true,
  includeExamples: true
});

await writeFile(`${outputDir}/${fileName}`, pdf);

// Store the filename and version in a JSON file so that VitePress can automatically use the correct link in the documentation.
await writeFile(
  "docs/.vitepress/pdf-meta.json",
  JSON.stringify({ fileName, version }, null, 2)
);

console.log(`PDF ready: ${outputDir}/${fileName}`);

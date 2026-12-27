import { readFile, writeFile, mkdir, readdir, unlink } from "node:fs/promises";
import { generatePdf } from "rapipdf/node";

console.log("Generating PDF from OpenAPI spec...");

// 1. Lees versienummer uit package.json
const pkg = JSON.parse(await readFile("package.json", "utf8"));
const version = pkg.version;
const fileName = `wiim-httpapi-v${version}.pdf`;
const outputDir = "docs/public";

await mkdir(outputDir, { recursive: true });

// 2. Ruim eventuele oudere PDF-versies op in docs/public
for (const file of await readdir(outputDir)) {
  if (file.startsWith("wiim-httpapi-v") && file.endsWith(".pdf")) {
    await unlink(`${outputDir}/${file}`);
  }
}

// 3. Genereer de PDF met versienummer prominent op het voorblad
const pdf = await generatePdf("openapi.yaml", {
  coverTitle: `Linkplay/WiiM HTTP API`,
  coverSubTitle: `Document versie v${version}`,
  footerText: `Linkplay/WiiM HTTP API — v${version}`,
  includeExamples: true,
});

await writeFile(`${outputDir}/${fileName}`, pdf);

// 4. Sla de bestandsnaam op zodat VitePress automatisch de juiste link gebruikt
await writeFile(
  "docs/.vitepress/pdf-meta.json",
  JSON.stringify({ fileName, version }, null, 2)
);

console.log(`PDF ready: ${outputDir}/${fileName}`);

import { writeFile } from "node:fs/promises";
import { generatePdf } from "rapipdf/node";

console.log("Generating PDF from OpenAPI spec...");
const pdf = await generatePdf("openapi.yaml", {
  coverTitle: "WiiM HTTP API",
  includeExamples: true,
});

await writeFile("docs/public/test-rapipdf.pdf", pdf);
console.log("Ready: test-rapipdf.pdf");

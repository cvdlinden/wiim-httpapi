// =======================================================
//  Audit script to export all endpoints from the OpenAPI spec
//  .Syntax: node scripts/audit-openapi.js
//  .Description: This script generates a CSV file containing all endpoints from the OpenAPI specification.
//  The CSV file will be saved as `endpoints-audit.csv` in the root directory.
//  .Note: Make sure you have installed the dependencies with 'npm install'.

const fs = require('fs');

const spec = JSON.parse(fs.readFileSync('./openapi.json', 'utf8'));

// Use semicolon (;) as a separator, which opens neatly in Dutch Excel
const SEP = ';';

const rows = [
    ['Stem (lowercase)', 'Stem (exact)', 'Path', 'Tag', 'Summary', 'Deprecated', 'OperationId'].join(SEP)
];

// Loop through all paths and methods in the OpenAPI spec
Object.entries(spec.paths || {}).forEach(([path, methods]) => {
    // Remove the leading '/' and take the first part before ':' as the stem
    const cleanPath = path.replace(/^\//, '');
    const baseCommand = cleanPath.split(':')[0];
    const baseLower = baseCommand.toLowerCase();

    Object.entries(methods).forEach(([method, details]) => {
        // Skip general path parameters
        if (method === 'parameters') return;

        const tags = (details.tags || ['No tag']).join(', ');
        // Remove any semicolons or line breaks from the summary so that the CSV does not break
        const summary = (details.summary || '').replace(/[\r\n;]+/g, ' ').trim();
        const deprecated = details.deprecated ? 'JA' : 'NEE';
        const opId = details.operationId || '';

        rows.push([
            baseLower,
            baseCommand,
            path,
            tags,
            summary,
            deprecated,
            opId
        ].join(SEP));
    });
});

// Add UTF-8 BOM (\uFEFF) so that Excel loads special characters correctly
fs.writeFileSync('./scripts/endpoints-audit.csv', '\uFEFF' + rows.join('\n'), 'utf8');

console.log(`Export ready! ${rows.length - 1} endpoints exported to endpoints-audit.csv`);

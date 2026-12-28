// =======================================================
//  Audit script to export all endpoints directly from openapi.yaml
//  .Syntax: node scripts/audit-openapi.js
//  .Description: Uses the 'yaml' package to parse openapi.yaml directly (capturing line numbers
//  and any literal duplicate keys) and exports all endpoints to `scripts/endpoints-audit.csv`.
// =======================================================

const fs = require('fs');
const YAML = require('yaml');

const yamlContent = fs.readFileSync('./openapi.yaml', 'utf8');
const SEP = ';';

const escapeCsv = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;

const normalizeCommand = (path) => {
    return path
        .replace(/^\//, '')
        .toLowerCase()
        .replace(/\{[^}]+\}/g, '{*}');
};

// Parse YAML AST with uniqueKeys: false so literal duplicates are preserved in the AST
const doc = YAML.parseDocument(yamlContent, { uniqueKeys: false });

if (doc.errors.length > 0) {
    console.warn('⚠️  YAML warnings/errors:', doc.errors.map(e => e.message));
}

// Helper to convert character offset to 1-based line number
const getLineNumber = (offset) => {
    if (typeof offset !== 'number') return '';
    return yamlContent.slice(0, offset).split(/\r?\n/).length;
};

const pathsNode = doc.get('paths', true);
const entries = [];
const exactCounts = {};
const normCounts = {};

if (pathsNode && Array.isArray(pathsNode.items)) {
    pathsNode.items.forEach((pair) => {
        const path = pair.key.value;
        const line = getLineNumber(pair.key.range?.[0]);
        const norm = normalizeCommand(path);
        const pathObj = pair.value?.toJSON() || {};

        exactCounts[path] = (exactCounts[path] || 0) + 1;
        normCounts[norm] = (normCounts[norm] || 0) + 1;

        Object.entries(pathObj).forEach(([method, details]) => {
            if (method === 'parameters') return;
            entries.push({ path, line, norm, details });
        });
    });
}

const rows = [
    ['Status', 'YAML Line', 'Normalized Command', 'Stem (exact)', 'Path', 'Tag', 'Summary', 'Deprecated', 'OperationId']
        .map(escapeCsv)
        .join(SEP)
];

entries.forEach(({ path, line, norm, details }) => {
    const baseCommand = path.replace(/^\//, '').split(':')[0];
    let status = 'UNIQUE';
    if (exactCounts[path] > 1) {
        status = `EXACT YAML DUPLICATE (${exactCounts[path]}x)`;
    } else if (normCounts[norm] > 1) {
        status = `VARIANT DUPLICATE (${normCounts[norm]}x)`;
    }

    const tags = (details.tags || ['No tag']).join(', ');
    const summary = (details.summary || '').replace(/[\r\n]+/g, ' ').trim();
    const deprecated = details.deprecated ? 'TRUE' : 'FALSE';
    const opId = details.operationId || '';

    rows.push([
        status,
        line,
        norm,
        baseCommand,
        path,
        tags,
        summary,
        deprecated,
        opId
    ].map(escapeCsv).join(SEP));
});

fs.writeFileSync('./scripts/endpoints-audit.csv', '\uFEFF' + rows.join('\n'), 'utf8');
console.log(`Export ready! ${rows.length - 1} endpoints exported directly from openapi.yaml to scripts/endpoints-audit.csv`);

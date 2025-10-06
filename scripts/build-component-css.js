#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const CSS_DIR = path.resolve(__dirname, '../src/tailwind/component-css');
const OUT_DIR = path.resolve(__dirname, '../src/tailwind/generated');

function toCamelCase(name) {
  return name.replace(/[-_]+(.)?/g, (_, chr) => (chr ? chr.toUpperCase() : '')).replace(/^(.)/, (m) => m.toLowerCase());
}

function parseCss(content) {
  const result = {};
  const cleaned = content.replace(/\/\*[\s\S]*?\*\//g, '');
  const regex = /([^{}]+)\{([^{}]*)\}/g;
  let match;
  while ((match = regex.exec(cleaned))) {
    const rawSelectors = match[1]
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const body = match[2]
      .split(';')
      .map((line) => line.trim())
      .filter(Boolean);
    const declarations = {};
    for (const decl of body) {
      const colonIndex = decl.indexOf(':');
      if (colonIndex === -1) continue;
      const prop = decl.slice(0, colonIndex).trim();
      const value = decl.slice(colonIndex + 1).trim();
      if (!prop || !value) continue;
      const normalizedValue = value.replace(/\s+/g, ' ');
      declarations[prop] = normalizedValue;
    }
    for (const selector of rawSelectors) {
      result[selector] = { ...(result[selector] || {}), ...declarations };
    }
  }
  return result;
}

function serialize(value, indentLevel = 1) {
  const indent = '  '.repeat(indentLevel);
  if (typeof value === 'string') {
    return `'${value.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
  }
  const entries = Object.entries(value);
  if (entries.length === 0) {
    return '{}';
  }
  const lines = entries.map(
    ([key, val]) => `${indent}'${key.replace(/'/g, "\\'")}': ${serialize(val, indentLevel + 1)}`,
  );
  return `{
${lines.join(',\n')}
${'  '.repeat(indentLevel - 1)}}`;
}

function build() {
  if (!fs.existsSync(CSS_DIR)) {
    console.error(`CSS directory not found: ${CSS_DIR}`);
    process.exit(1);
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });

  const cssFiles = fs
    .readdirSync(CSS_DIR)
    .filter((file) => file.endsWith('.css'))
    .sort();

  const componentNames = [];

  for (const file of cssFiles) {
    const baseName = path.basename(file, '.css');
    const componentName = toCamelCase(baseName);
    componentNames.push({ baseName, componentName });

    const cssContent = fs.readFileSync(path.join(CSS_DIR, file), 'utf8');
    const parsed = parseCss(cssContent);
    const literal = serialize(parsed, 2);
    const tsContent = `export const ${componentName}Components = ${literal} as const;\n`;
    fs.writeFileSync(path.join(OUT_DIR, `${baseName}.ts`), tsContent + '\n');
  }

  const imports = componentNames
    .map(({ baseName, componentName }) => `import { ${componentName}Components } from './${baseName}';`)
    .join('\n');

  const spreads = componentNames.map(({ componentName }) => `  ...${componentName}Components,`).join('\n');

  const indexContent = `${imports}\n\nexport const componentStyles = {\n${spreads}\n} as const;\n`;
  fs.writeFileSync(path.join(OUT_DIR, `index.ts`), indexContent);
}

build();

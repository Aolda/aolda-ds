const path = require('path');
const fs = require('fs-extra');
const fg = require('fast-glob');
const { optimize } = require('svgo');
const svgoConfig = require('../svgo.config.js');

const SRC = path.resolve(__dirname, '../src/icons/svg');
const OUT = path.resolve(__dirname, '../src/icons/react');
const INDEX = path.resolve(__dirname, '../src/icons/index.ts');

const COLOR_REPLACEMENTS = [
  ['#000000', 'currentColor'],
  ['#000', 'currentColor'],
  ['#777777', 'currentColor'],
  ['#777', 'currentColor'],
];

const toPascal = (input) =>
  input.replace(/(^[a-zA-Z])|([-_][a-zA-Z])/g, (match) => match.replace(/[-_]/, '').toUpperCase());

async function generate() {
  if (!fs.existsSync(SRC)) {
    console.error('SVG source directory not found:', SRC);
    process.exit(1);
  }

  await fs.emptyDir(OUT);

  const files = await fg('**/*.svg', { cwd: SRC });
  if (!files.length) {
    console.warn('No SVG icons found.');
    await fs.outputFile(INDEX, '\n');
    return;
  }

  const exports = [];

  for (const file of files.sort()) {
    const svgPath = path.join(SRC, file);
    const svgCode = await fs.readFile(svgPath, 'utf8');
    const baseName = path.basename(file, '.svg');
    const componentName = toPascal(baseName);

    const optimized = optimize(svgCode, {
      path: svgPath,
      ...svgoConfig,
    });

    const baseSvg = optimized.data.replace(/<svg([^>]*)>/, (match, attrs) => {
      const withoutWidth = attrs.replace(/\swidth="[^"]*"/, '');
      const withoutHeight = withoutWidth.replace(/\sheight="[^"]*"/, '');
      return `<svg${withoutHeight}>`;
    });

    const withDynamicSize = baseSvg.replace('<svg', '<svg {...(size ? { width: size, height: size } : {})} {...props}');

    const recolored = COLOR_REPLACEMENTS.reduce(
      (acc, [from, to]) => acc.replace(new RegExp(from, 'ig'), to),
      withDynamicSize,
    );

    // Convert attributes to React/JSX friendly names
    const reactified = recolored
      .replace(/stroke-width=/g, 'strokeWidth=')
      .replace(/stroke-linecap=/g, 'strokeLinecap=')
      .replace(/stroke-linejoin=/g, 'strokeLinejoin=')
      .replace(/fill-rule=/g, 'fillRule=')
      .replace(/clip-rule=/g, 'clipRule=')
      .replace(/\sclass=/g, ' className=');

    const component = `import type { SVGProps } from 'react';\n\nexport type IconProps = SVGProps<SVGSVGElement> & { size?: number };\n\nconst ${componentName} = ({ size, ...props }: IconProps) => (\n  ${reactified}\n);\n\nexport default ${componentName};\n`;

    await fs.outputFile(path.join(OUT, `${componentName}.tsx`), component, 'utf8');
    exports.push(`export { default as ${componentName} } from './react/${componentName}';`);
  }

  await fs.outputFile(INDEX, exports.join('\n') + '\n', 'utf8');
  console.log(`Generated ${exports.length} icons.`);
}

generate().catch((error) => {
  console.error(error);
  process.exit(1);
});

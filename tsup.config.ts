import { defineConfig } from 'tsup';
import fg from 'fast-glob';

const toKebabCase = (value: string) => value.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

const componentEntryFiles = fg.sync('src/ui/*/index.ts');

const componentEntries = Object.fromEntries(
  componentEntryFiles
    .map((file) => {
      const match = file.match(/^src\/ui\/([^/]+)\/index\.ts$/);
      if (!match) return null;
      const dir = match[1];
      const name = toKebabCase(dir);
      return [`${name}/index`, file];
    })
    .filter((entry): entry is [string, string] => Boolean(entry)),
);

const entry = {
  index: 'src/index.ts',
  'tailwind/index': 'src/tailwind/plugin.ts',
  ...componentEntries,
};

export default defineConfig({
  entry,
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: true,
  clean: true,
  target: 'es2021',
  external: ['react', 'react-dom', '@radix-ui/react-slot', 'class-variance-authority', 'clsx', 'tailwind-merge'],
});

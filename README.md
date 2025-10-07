# @aolda/ui

This package provides shared UI primitives and a Tailwind plugin for consumer projects.

## Using the Tailwind plugin

```ts
// tailwind.config.ts (or tailwind.config.js)
import aoldaPlugin from '@aolda/ui/tailwind';

export default {
  content: [
    './src/**/*.{ts,tsx,js,jsx}',
    // ...your other globs
  ],
  plugins: [aoldaPlugin],
};
```

In addition to enabling the plugin you still need to import the theme tokens:

```ts
import '@aolda/ui/styles.css';
```

The plugin injects the component class definitions generated from `src/tailwind/component-css`, so consumers don't need to safelist classes or scan `node_modules` during their Tailwind build.

## Developing components

- Author component styles in `src/tailwind/component-css/*.css`.
- Run `pnpm build` (or `node scripts/build-component-css.js`) to regenerate the Tailwind plugin artifacts under `src/tailwind/generated`.
- Components should apply the generated classes (for example `aolda-btn`, `aolda-btn--primary-filled`) instead of raw Tailwind utility strings.

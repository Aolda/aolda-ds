import type { StorybookConfig } from '@storybook/react-vite';
import path from 'node:path';
import { mergeConfig } from 'vite';
import react from '@vitejs/plugin-react';

const config: StorybookConfig = {
  stories: ['../stories/**/*.stories.@(ts|tsx|mdx)'],
  addons: ['@storybook/addon-essentials', '@storybook/addon-a11y'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  docs: {
    autodocs: 'tag',
  },
  viteFinal: async (baseConfig) => {
    const { default: tailwind } = await import('@tailwindcss/vite');

    process.env.TAILWIND_CONFIG = path.resolve(__dirname, '../tailwind.config.ts');

    return mergeConfig(baseConfig, {
      plugins: [react(), tailwind()],
    });
  },
};

export default config;

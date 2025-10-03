import type { Config } from 'tailwindcss';
import aoldaUi from './src/tailwind/plugin';

const config: Config = {
  content: [
    './src/**/*.{ts,tsx,js,jsx}',
    './stories/**/*.{ts,tsx,js,jsx,mdx}',
    './.storybook/**/*.{ts,tsx,js,jsx}',
  ],
  plugins: [aoldaUi],
};

export default config;

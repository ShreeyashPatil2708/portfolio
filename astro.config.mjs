// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://portfolio.patilshreeyash2708.workers.dev',
  vite: {
    plugins: [tailwindcss()],
  },
});

// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://example.com', // TODO: replace with your real site URL
  vite: {
    plugins: [tailwindcss()],
  },
});

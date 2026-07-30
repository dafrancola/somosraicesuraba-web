import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://somosraicesuraba.org',
  vite: {
    plugins: [tailwindcss()],
  },
});

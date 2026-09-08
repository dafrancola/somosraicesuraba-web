import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://www.somosraicesuraba.org',
  adapter: vercel(),
  // El login del panel hace su propia validación de origen en /api/oauth;
  // el chequeo global de Astro da falsos 403 detrás del proxy de Vercel.
  security: { checkOrigin: false },
  vite: {
    plugins: [tailwindcss()],
  },
});

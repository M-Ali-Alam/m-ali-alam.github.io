import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://muhammadalialam.com',
  vite: {
    plugins: [tailwindcss()],
  },
});

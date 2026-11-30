// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Netlify sets URL to the site's primary address during builds.
  // Replace with the final domain once it is connected.
  site: process.env.URL,
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});

import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

export default defineConfig({
  plugins: [svelte()],
  // relative asset URLs so the build works from any subpath (GitHub Pages /<repo>/)
  base: './',
  optimizeDeps: {
    entries: ['index.html'],
  },
  build: {
    target: 'esnext',
    chunkSizeWarningLimit: 4000,
  },
  server: {
    port: 5173,
    host: true,
  },
});
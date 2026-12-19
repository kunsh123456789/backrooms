import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: { host: true, port: 5173 },
  // not minified: errors shown in the game then name the real function that failed
  build: { target: 'es2020', chunkSizeWarningLimit: 4000, minify: false },
});

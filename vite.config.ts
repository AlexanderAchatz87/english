import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' so the site works under any path (GitHub Pages or your own web space).
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { port: 5174, strictPort: true },
});

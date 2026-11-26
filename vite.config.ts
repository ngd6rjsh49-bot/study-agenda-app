import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  base: './', // Ensures assets load correctly on Netlify Drop, GitHub Pages, or any subpath
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    host: true
  }
});

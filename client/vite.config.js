import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite keeps the frontend fast during development and produces an optimized static build for deployment.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    globals: true
  }
});


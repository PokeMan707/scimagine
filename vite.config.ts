import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const SCIDRAW_PROXY = {
  '/scidraw-api': {
    target: 'https://scidraw.io',
    changeOrigin: true,
    rewrite: (path: string) => path.replace(/^\/scidraw-api/, '/api/v1')
  },
  '/scidraw-files': {
    target: 'https://scidraw.io',
    changeOrigin: true,
    rewrite: (path: string) => path.replace(/^\/scidraw-files/, '/files')
  }
};

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: SCIDRAW_PROXY
  },
  preview: {
    proxy: SCIDRAW_PROXY
  },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx']
  }
});

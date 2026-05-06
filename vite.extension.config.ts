import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// Chrome extension build: external JS/CSS files (Manifest V3 disallows inline scripts).
export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
  base: './',
  build: {
    outDir: 'dist-extension',
    assetsInlineLimit: 0,
    rollupOptions: {
      output: {
        // No code splitting — keep it predictable for the extension package
        inlineDynamicImports: true,
        entryFileNames: 'assets/index.js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name][extname]',
      },
    },
  },
});

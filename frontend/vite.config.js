import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' permite publicar tanto na raiz (Vercel) quanto em subpasta (GitHub Pages)
export default defineConfig({
    plugins: [react()],
    base: './',
});

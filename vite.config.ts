import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base path of the deployed site. "/" for the production domain (https://navitechteachnologies.in/).
// A preview build for the GitHub project site uses NAVITECH_BASE=/navitech-website/ (see scripts/build-variant.mjs).
const base = process.env.NAVITECH_BASE || '/';
const now = new Date();
const buildDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

export default defineConfig({
  base,
  plugins: [react()],
  define: {
    __BUILD_YEAR__: JSON.stringify(now.getFullYear()),
    __BUILD_DATE__: JSON.stringify(buildDate),
  },
  build: {
    // dist/ for production; scripts/build-variant.mjs writes a project-site preview to dist-project-site/.
    outDir: process.env.NAVITECH_OUT || 'dist',
    // Keep bundled files apart from the brand images in /assets/brand and /assets/images.
    assetsDir: 'assets/app',
    modulePreload: { polyfill: false },
    sourcemap: false,
  },
  server: { port: 5173, strictPort: true },
});

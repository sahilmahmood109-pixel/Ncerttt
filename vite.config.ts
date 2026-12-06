import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';

const FIREBASE_CDN_VERSION = '11.10.0';
const FIREBASE_CDN_MAP: Record<string, string> = {
  'firebase/app': `https://www.gstatic.com/firebasejs/${FIREBASE_CDN_VERSION}/firebase-app.js`,
  'firebase/auth': `https://www.gstatic.com/firebasejs/${FIREBASE_CDN_VERSION}/firebase-auth.js`,
  'firebase/firestore': `https://www.gstatic.com/firebasejs/${FIREBASE_CDN_VERSION}/firebase-firestore.js`,
};

/**
 * Resolves Firebase Modular Web SDK imports to Google's official Firebase CDN ESM modules
 * in both dev and production builds, avoiding ~148 MB of firebase/@firebase packages in node_modules.
 */
function firebaseCdnPlugin(): Plugin {
  return {
    name: 'firebase-cdn-external',
    enforce: 'pre',
    resolveId(source) {
      const cdnUrl = FIREBASE_CDN_MAP[source];
      if (cdnUrl) {
        return { id: cdnUrl, external: true };
      }
      return null;
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      firebaseCdnPlugin(),
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
        },
      },
    ],
    build: {
      sourcemap: false,
      copyPublicDir: false,
      chunkSizeWarningLimit: 2500,
    },
    optimizeDeps: {
      exclude: ['firebase/app', 'firebase/auth', 'firebase/firestore'],
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
        'lucide-react': path.resolve(__dirname, 'src/components/LucideIcons.tsx'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

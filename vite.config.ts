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

/**
 * Recursively links files from public/ into dist/ using hardlinks (falling back to copyFileSync
 * across devices). This ensures dist/ contains 100% of public/ assets (NCERT PDFs, Tap-to-Reveal
 * images, PYQ diagrams, PDF.js/jsPDF vendor files, manifest, sw.js) for Android APK, Firebase Hosting,
 * and Cloud Run deployments WITHOUT doubling disk usage!
 */
function linkDirectoryFiles(srcDir: string, destDir: string, skipSubpaths: string[] = []): void {
  if (!fs.existsSync(srcDir)) return;
  const entries = fs.readdirSync(srcDir, { withFileTypes: true });
  if (entries.length === 0) return;
  fs.mkdirSync(destDir, { recursive: true });
  for (const entry of entries) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (skipSubpaths.includes(srcPath)) continue;
    if (entry.isDirectory()) {
      linkDirectoryFiles(srcPath, destPath, skipSubpaths);
    } else if (entry.isFile()) {
      try {
        if (fs.existsSync(destPath)) {
          fs.unlinkSync(destPath);
        }
        fs.linkSync(srcPath, destPath);
      } catch {
        fs.copyFileSync(srcPath, destPath);
      }
    }
  }
}

export default defineConfig(() => {
  const parsedRunNumber = Number.parseInt(process.env.GITHUB_RUN_NUMBER || '', 10);
  const appBuildNumber = Number.isFinite(parsedRunNumber) && parsedRunNumber > 0 ? parsedRunNumber : 0;

  return {
    define: {
      __APP_BUILD_NUMBER__: JSON.stringify(appBuildNumber),
    },
    plugins: [
      firebaseCdnPlugin(),
      react(),
      tailwindcss(),
      // Populates dist/ with root PWA files from public/ (manifest, sw.js, icons).
      // On Vercel and GitHub Actions (Android APK), also link public/assets/ (PDFs, static audio, diagrams)
      // because Vercel serves dist/ directly and Capacitor bundles dist/. On local AI Studio builds,
      // skip public/assets/ since server.ts serves public/ directly, keeping workspace well under 250 MB.
      {
        name: 'link-public-assets-to-dist',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) return;
          const rootDir = import.meta.dirname;
          const publicDir = path.resolve(rootDir, 'public');
          const distDir = path.resolve(rootDir, 'dist');
          const includePublicAssets =
            Boolean(process.env.VERCEL || process.env.GITHUB_ACTIONS) &&
            process.env.VITE_LITE_APK !== 'true';
          const skipPaths = includePublicAssets
            ? [path.resolve(publicDir, 'assets', 'aistudio')]
            : [path.resolve(publicDir, 'assets')];
          linkDirectoryFiles(publicDir, distDir, skipPaths);
        },
      },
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
          const rootDir = import.meta.dirname;
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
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
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'vendor-react',
                test: /[\\/]node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/,
                priority: 30,
              },
              {
                name: 'vendor-motion',
                test: /[\\/]node_modules[\\/](motion|framer-motion)[\\/]/,
                priority: 25,
              },
              {
                name: 'data-zoology',
                test: /[\\/]src[\\/]data[\\/]chapters[\\/]/,
                priority: 20,
              },
              {
                name: 'data-botany',
                test: /[\\/]src[\\/]data[\\/]botany[\\/]/,
                priority: 20,
              },
              {
                name: 'data-chemistry',
                test: /[\\/]src[\\/]data[\\/](chemistry|sahilChemistry)[\\/]/,
                priority: 20,
              },
              {
                name: 'data-physics',
                test: /[\\/]src[\\/]data[\\/](physics|sahilPhysics)[\\/]/,
                priority: 20,
              },
              {
                name: 'data-explanations',
                test: /[\\/]src[\\/]data[\\/]explanations[\\/]/,
                priority: 20,
              },
              {
                name: 'data-pyq',
                test: /[\\/]src[\\/]data[\\/]pyq[\\/]/,
                priority: 20,
              },
            ],
          },
        },
      },
    },
    optimizeDeps: {
      exclude: ['firebase/app', 'firebase/auth', 'firebase/firestore'],
    },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
        'lucide-react': path.resolve(import.meta.dirname, 'src/components/LucideIcons.tsx'),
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

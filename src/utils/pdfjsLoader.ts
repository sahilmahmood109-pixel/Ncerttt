const PDFJS_VERSION = '4.10.38';
const PDFJS_CDN_CANDIDATES = [
  {
    libUrl: `https://cdn.jsdelivr.net/npm/pdfjs-dist@${PDFJS_VERSION}/build/pdf.min.mjs`,
    workerUrl: `https://cdn.jsdelivr.net/npm/pdfjs-dist@${PDFJS_VERSION}/build/pdf.worker.min.mjs`,
  },
  {
    libUrl: `https://unpkg.com/pdfjs-dist@${PDFJS_VERSION}/build/pdf.min.mjs`,
    workerUrl: `https://unpkg.com/pdfjs-dist@${PDFJS_VERSION}/build/pdf.worker.min.mjs`,
  },
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let cachedPdfjsPromise: Promise<any> | null = null;

/**
 * Loads PDF.js on demand from CDN in the browser (zero server/bundle bloat)
 * and configures its matching Web Worker URL.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function loadPdfjs(): Promise<any> {
  if (cachedPdfjsPromise) return cachedPdfjsPromise;

  cachedPdfjsPromise = (async () => {
    let lastError: unknown = null;
    for (const candidate of PDFJS_CDN_CANDIDATES) {
      try {
        // Use native browser dynamic import without Vite trying to bundle the CDN URL
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const mod: any = await import(/* @vite-ignore */ candidate.libUrl);
        if (mod && mod.getDocument) {
          if (mod.GlobalWorkerOptions) {
            mod.GlobalWorkerOptions.workerSrc = candidate.workerUrl;
          }
          return mod;
        }
      } catch (err) {
        lastError = err;
      }
    }
    cachedPdfjsPromise = null;
    throw lastError instanceof Error
      ? lastError
      : new Error('Could not load PDF renderer. Please check your internet connection and retry.');
  })();

  return cachedPdfjsPromise;
}

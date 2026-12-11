const PDFLIB_VERSION = '1.17.1';
const PDFLIB_SCRIPT_URLS = [
  `https://cdn.jsdelivr.net/npm/pdf-lib@${PDFLIB_VERSION}/dist/pdf-lib.min.js`,
  `https://unpkg.com/pdf-lib@${PDFLIB_VERSION}/dist/pdf-lib.min.js`,
];

export interface PdfLibDocLike {
  getPageCount: () => number;
  copyPages: (srcDoc: PdfLibDocLike, indices: number[]) => Promise<unknown[]>;
  addPage: (page: unknown) => void;
  save: () => Promise<Uint8Array>;
}

export interface PdfLibNamespace {
  PDFDocument: {
    load: (
      pdf: ArrayBuffer | Uint8Array | string,
      options?: { ignoreEncryption?: boolean }
    ) => Promise<PdfLibDocLike>;
    create: () => Promise<PdfLibDocLike>;
  };
}

let cachedPdfLibPromise: Promise<PdfLibNamespace> | null = null;

function readWindowPdfLib(): PdfLibNamespace | null {
  if (typeof window === 'undefined') return null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const w = window as any;
  const lib = w?.PDFLib;
  return lib && typeof lib?.PDFDocument?.load === 'function' ? (lib as PdfLibNamespace) : null;
}

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
    if (existing) {
      if (readWindowPdfLib()) {
        resolve();
        return;
      }
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error(`Failed to load ${src}`)), {
        once: true,
      });
      return;
    }

    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.onload = () => resolve();
    script.onerror = () => {
      script.remove();
      reject(new Error(`Failed to load ${src}`));
    };
    document.head.appendChild(script);
  });
}

/**
 * Loads `pdf-lib` lazily on demand from CDN (matching `jspdfLoader.ts` & `pdfjsLoader.ts`),
 * saving ~20.5 MB in `node_modules` and ~530 KB in the client bundle.
 */
export function loadPdfLib(): Promise<PdfLibNamespace> {
  const existing = readWindowPdfLib();
  if (existing) return Promise.resolve(existing);
  if (cachedPdfLibPromise) return cachedPdfLibPromise;

  cachedPdfLibPromise = (async () => {
    let lastError: unknown = null;
    for (const url of PDFLIB_SCRIPT_URLS) {
      try {
        await loadScript(url);
        const lib = readWindowPdfLib();
        if (lib) return lib;
      } catch (err) {
        lastError = err;
      }
    }
    cachedPdfLibPromise = null;
    throw lastError instanceof Error
      ? lastError
      : new Error('Could not load PDF splitter. Please check your internet connection and retry.');
  })();

  return cachedPdfLibPromise;
}

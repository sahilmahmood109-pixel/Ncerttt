const JSPDF_VERSION = '2.5.2';
const JSPDF_CDN_URLS = [
  `https://cdn.jsdelivr.net/npm/jspdf@${JSPDF_VERSION}/dist/jspdf.umd.min.js`,
  `https://unpkg.com/jspdf@${JSPDF_VERSION}/dist/jspdf.umd.min.js`,
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type JsPdfConstructor = new (options?: Record<string, unknown>) => any;

let cachedJsPdfPromise: Promise<JsPdfConstructor> | null = null;

function readWindowJsPdf(): JsPdfConstructor | null {
  if (typeof window === 'undefined') return null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const w = window as any;
  const ctor = w?.jspdf?.jsPDF || w?.jsPDF;
  return typeof ctor === 'function' ? (ctor as JsPdfConstructor) : null;
}

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
    if (existing) {
      if (readWindowJsPdf()) {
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
 * Loads jsPDF lazily on demand from CDN when the user exports/views a generated PDF,
 * avoiding ~38 MB of unused jspdf/html2canvas/core-js build dependencies.
 */
export function loadJsPdf(): Promise<JsPdfConstructor> {
  const existing = readWindowJsPdf();
  if (existing) return Promise.resolve(existing);
  if (cachedJsPdfPromise) return cachedJsPdfPromise;

  cachedJsPdfPromise = (async () => {
    let lastError: unknown = null;
    for (const url of JSPDF_CDN_URLS) {
      try {
        await loadScript(url);
        const ctor = readWindowJsPdf();
        if (ctor) return ctor;
      } catch (err) {
        lastError = err;
      }
    }
    cachedJsPdfPromise = null;
    throw lastError instanceof Error
      ? lastError
      : new Error('Could not load PDF generator. Please check your internet connection and retry.');
  })();

  return cachedJsPdfPromise;
}

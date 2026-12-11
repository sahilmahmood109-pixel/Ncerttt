const PDFJS_VERSION = '4.10.38';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let cachedPdfjsPromise: Promise<any> | null = null;
let cachedBlobWorkerUrl: string | null = null;

/**
 * Polyfill ES2024 Promise.withResolvers for older Android WebView / Safari builds
 * so PDF.js never crashes with "Promise.withResolvers is not a function".
 */
function ensurePdfjsBrowserPolyfills(): void {
  const P = Promise as unknown as {
    withResolvers?: <T>() => {
      promise: Promise<T>;
      resolve: (value: T | PromiseLike<T>) => void;
      reject: (reason?: unknown) => void;
    };
  };
  if (typeof P.withResolvers !== 'function') {
    P.withResolvers = function <T>() {
      let resolve!: (value: T | PromiseLike<T>) => void;
      let reject!: (reason?: unknown) => void;
      const promise = new Promise<T>((res, rej) => {
        resolve = res;
        reject = rej;
      });
      return { promise, resolve, reject };
    };
  }
}

function resolveSameOriginUrl(path: string): string {
  if (typeof window === 'undefined') return path;
  return new URL(path, window.location.origin).href;
}

async function createSameOriginWorkerBlobUrl(remoteWorkerUrl: string): Promise<string> {
  if (cachedBlobWorkerUrl) return cachedBlobWorkerUrl;
  const res = await fetch(remoteWorkerUrl);
  if (!res.ok) {
    throw new Error(`Failed to fetch PDF worker (HTTP ${res.status})`);
  }
  const code = await res.text();
  cachedBlobWorkerUrl = URL.createObjectURL(
    new Blob([code], { type: 'text/javascript' }),
  );
  return cachedBlobWorkerUrl;
}

/**
 * Loads the Mozilla legacy (Android WebView + Safari compatible) PDF.js bundle
 * from same-origin `/assets/vendor/pdf.min.js` first (works 100% offline in APK & PWA),
 * with an automatic CDN + same-origin Blob Worker fallback.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function loadPdfjs(): Promise<any> {
  if (cachedPdfjsPromise) return cachedPdfjsPromise;

  ensurePdfjsBrowserPolyfills();

  cachedPdfjsPromise = (async () => {
    const localLibUrl = resolveSameOriginUrl('/assets/vendor/pdf.min.js');
    const localWorkerUrl = resolveSameOriginUrl('/assets/vendor/pdf.worker.min.js');

    // 1. Primary path: Same-origin legacy build (no CORS/Worker/WebView ES2024 errors, works offline in APK)
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const mod: any = await import(/* @vite-ignore */ localLibUrl);
      if (mod && mod.getDocument) {
        if (mod.GlobalWorkerOptions) {
          mod.GlobalWorkerOptions.workerSrc = localWorkerUrl;
        }
        return mod;
      }
    } catch {
      // Fall through to CDN fallback
    }

    // 2. Fallback path: Legacy CDN module + same-origin Blob Worker
    const cdnCandidates = [
      {
        libUrl: `https://cdn.jsdelivr.net/npm/pdfjs-dist@${PDFJS_VERSION}/legacy/build/pdf.min.mjs`,
        workerUrl: `https://cdn.jsdelivr.net/npm/pdfjs-dist@${PDFJS_VERSION}/legacy/build/pdf.worker.min.mjs`,
      },
      {
        libUrl: `https://unpkg.com/pdfjs-dist@${PDFJS_VERSION}/legacy/build/pdf.min.mjs`,
        workerUrl: `https://unpkg.com/pdfjs-dist@${PDFJS_VERSION}/legacy/build/pdf.worker.min.mjs`,
      },
    ];

    let lastError: unknown = null;
    for (const candidate of cdnCandidates) {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const mod: any = await import(/* @vite-ignore */ candidate.libUrl);
        if (mod && mod.getDocument) {
          if (mod.GlobalWorkerOptions) {
            try {
              mod.GlobalWorkerOptions.workerSrc = await createSameOriginWorkerBlobUrl(
                candidate.workerUrl,
              );
            } catch {
              mod.GlobalWorkerOptions.workerSrc = candidate.workerUrl;
            }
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

/**
 * Per ISO 32000-1 (PDF 1.7), the `%PDF-` signature can appear anywhere within
 * the first 1024 bytes (e.g., files exported by mobile scanners / WhatsApp may
 * contain leading BOM or whitespace bytes).
 */
export function findPdfHeaderOffset(bytes: Uint8Array): number {
  const limit = Math.min(bytes.length - 5, 1024);
  for (let i = 0; i <= limit; i++) {
    if (
      bytes[i] === 0x25 && // %
      bytes[i + 1] === 0x50 && // P
      bytes[i + 2] === 0x44 && // D
      bytes[i + 3] === 0x46 && // F
      bytes[i + 4] === 0x2d // -
    ) {
      return i;
    }
  }
  return -1;
}

/**
 * Validates that a byte buffer contains a real PDF header and returns a fresh
 * ArrayBuffer-backed copy starting cleanly at `%PDF-` (safe to transfer to a PDF.js worker).
 */
export function extractValidPdfBytes(rawBytes: Uint8Array): Uint8Array<ArrayBuffer> | null {
  if (!rawBytes || rawBytes.byteLength < 5) return null;
  const offset = findPdfHeaderOffset(rawBytes);
  if (offset < 0) return null;
  const sliceLen = rawBytes.byteLength - offset;
  const out = new Uint8Array(new ArrayBuffer(sliceLen));
  out.set(offset === 0 ? rawBytes : rawBytes.subarray(offset));
  return out;
}

/**
 * Opens a PDF document with PDF.js using the worker first, and automatically
 * falls back to main-thread parsing (`disableWorker: true`) if the browser or
 * Android WebView blocks module workers.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function openPdfDocument(pdfjsLib: any, rawBytes: Uint8Array): Promise<any> {
  const cleanBytes = extractValidPdfBytes(rawBytes);
  if (!cleanBytes) {
    throw new Error(
      'This file is not a valid PDF document (missing %PDF- header). Please re-export or choose a valid PDF file.',
    );
  }

  try {
    const task = pdfjsLib.getDocument({
      data: cleanBytes.slice(),
      isEvalSupported: false,
    });
    return await task.promise;
  } catch (primaryErr) {
    const msg = primaryErr instanceof Error ? primaryErr.message.toLowerCase() : String(primaryErr).toLowerCase();
    const isPasswordErr =
      (primaryErr as { name?: string } | null)?.name === 'PasswordException' ||
      msg.includes('password');
    const isInvalidPdfErr =
      (primaryErr as { name?: string } | null)?.name === 'InvalidPDFException';

    if (isPasswordErr) {
      throw new Error('This PDF is password-protected. Please unlock/remove the password before uploading.');
    }
    if (isInvalidPdfErr) {
      throw new Error('This PDF file appears corrupted or incomplete. Please re-export it as a standard PDF.');
    }

    // Retry cleanly without worker (handles Android WebView / iframe / CSP worker restrictions)
    const fallbackTask = pdfjsLib.getDocument({
      data: cleanBytes.slice(),
      disableWorker: true,
      isEvalSupported: false,
    });
    return await fallbackTask.promise;
  }
}


import {
  BIO_LAB_PDF_URLS,
  BIO_LAB_VISUALS,
  BioClassLevel,
  BioLabVisual,
} from '../data/bioLabData';
import { extractValidPdfBytes, loadPdfjs, openPdfDocument } from './pdfjsLoader';

export interface RenderedBioVisual {
  dataUrl: string;
  width: number;
  height: number;
}

export const BIO_LAB_REQUIRED_PAGES: Record<BioClassLevel, number> = {
  11: 105,
  12: 56,
};

export class MissingBioLabPdfError extends Error {
  public readonly classLevel: BioClassLevel;

  constructor(classLevel: BioClassLevel, message?: string) {
    super(
      message ??
        `Class ${classLevel === 11 ? 'XI' : 'XII'} NCERT Diagrams PDF is not loaded on the server or in local storage.`
    );
    this.name = 'MissingBioLabPdfError';
    this.classLevel = classLevel;
  }
}

const DB_NAME = 'ncert_bio_lab_pdfs_v1';
const DB_VERSION = 1;
const STORE_NAME = 'pdfs';

function openBioLabDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || typeof window.indexedDB === 'undefined') {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function readLocalPdfBytes(classLevel: BioClassLevel): Promise<ArrayBuffer | null> {
  const db = await openBioLabDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(String(classLevel));
      req.onsuccess = () => {
        const val = req.result;
        resolve(val instanceof ArrayBuffer ? val : null);
      };
      req.onerror = () => resolve(null);
      tx.oncomplete = () => db.close();
      tx.onabort = () => db.close();
    } catch {
      db.close();
      resolve(null);
    }
  });
}

async function writeLocalPdfBytes(classLevel: BioClassLevel, bytes: ArrayBuffer): Promise<void> {
  const db = await openBioLabDb();
  if (!db) {
    throw new Error('Browser storage (IndexedDB) is unavailable in this environment.');
  }
  return new Promise((resolve, reject) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(bytes, String(classLevel));
      req.onerror = () => reject(req.error ?? new Error('Failed to save PDF locally.'));
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error ?? new Error('Failed to save PDF locally.'));
      };
    } catch (err) {
      db.close();
      reject(err);
    }
  });
}

export async function clearLocalBioLabPdf(classLevel: BioClassLevel): Promise<void> {
  delete pdfDocPromises[classLevel];
  clearRenderedCacheForClass(classLevel);
  const db = await openBioLabDb();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(String(classLevel));
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

export async function getBioLabLocalPdfStatus(): Promise<Record<BioClassLevel, boolean>> {
  const [has11, has12] = await Promise.all([readLocalPdfBytes(11), readLocalPdfBytes(12)]);
  return {
    11: Boolean(has11 && has11.byteLength > 1024),
    12: Boolean(has12 && has12.byteLength > 1024),
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const pdfDocPromises: Partial<Record<BioClassLevel, Promise<any>>> = {};
const renderedImageCache = new Map<string, RenderedBioVisual>();
const inFlightRenders = new Map<string, Promise<RenderedBioVisual>>();
const MAX_CACHE_ENTRIES = 60;

function clearRenderedCacheForClass(classLevel: BioClassLevel): void {
  const visualIds = new Set(
    BIO_LAB_VISUALS.filter((v) => v.classLevel === classLevel).map((v) => v.id)
  );
  for (const key of Array.from(renderedImageCache.keys())) {
    const id = key.split('@')[0];
    if (visualIds.has(id)) {
      renderedImageCache.delete(key);
    }
  }
  for (const key of Array.from(inFlightRenders.keys())) {
    const id = key.split('@')[0];
    if (visualIds.has(id)) {
      inFlightRenders.delete(key);
    }
  }
}

function rememberCache(key: string, value: RenderedBioVisual): void {
  if (renderedImageCache.has(key)) {
    renderedImageCache.delete(key);
  }
  renderedImageCache.set(key, value);
  if (renderedImageCache.size > MAX_CACHE_ENTRIES) {
    const oldestKey = renderedImageCache.keys().next().value;
    if (oldestKey !== undefined) {
      renderedImageCache.delete(oldestKey);
    }
  }
}

export async function saveLocalBioLabPdf(
  classLevel: BioClassLevel,
  file: File
): Promise<{ pageCount: number }> {
  const buf = await file.arrayBuffer();
  const cleanBytes = extractValidPdfBytes(new Uint8Array(buf));
  if (!cleanBytes) {
    throw new Error('Selected file is not a valid PDF document (missing %PDF- header).');
  }

  const pdfjsLib = await loadPdfjs();
  const doc = await openPdfDocument(pdfjsLib, cleanBytes);
  const minPages = BIO_LAB_REQUIRED_PAGES[classLevel];
  if (doc.numPages < minPages) {
    throw new Error(
      `This PDF has ${doc.numPages} pages, but the Class ${
        classLevel === 11 ? 'XI' : 'XII'
      } Diagrams Compendium requires at least ${minPages} pages. Please select the matching NCERT diagram PDF.`
    );
  }

  await writeLocalPdfBytes(classLevel, cleanBytes.buffer.slice(0));
  delete pdfDocPromises[classLevel];
  clearRenderedCacheForClass(classLevel);
  return { pageCount: doc.numPages };
}

/**
 * Lazily fetches and caches the Class XI or Class XII NCERT Biology Visual Compendium PDF
 * from the server, falling back to a locally saved IndexedDB copy if the server file is absent.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getBioLabPdfDoc(classLevel: BioClassLevel): Promise<any> {
  const existing = pdfDocPromises[classLevel];
  if (existing) return existing;

  const promise = (async () => {
    const pdfjsLib = await loadPdfjs();
    const url = BIO_LAB_PDF_URLS[classLevel];

    try {
      const resp = await fetch(url, { cache: 'no-cache' });
      if (resp.ok) {
        const contentType = resp.headers.get('content-type')?.toLowerCase() ?? '';
        if (!contentType.includes('text/html')) {
          const buf = await resp.arrayBuffer();
          const cleanBytes = extractValidPdfBytes(new Uint8Array(buf));
          if (cleanBytes) {
            return await openPdfDocument(pdfjsLib, cleanBytes);
          }
        }
      }
    } catch {
      // Network error or missing server file — try browser IndexedDB fallback below
    }

    const localBuf = await readLocalPdfBytes(classLevel);
    if (localBuf) {
      const cleanLocal = extractValidPdfBytes(new Uint8Array(localBuf));
      if (cleanLocal) {
        return await openPdfDocument(pdfjsLib, cleanLocal);
      }
    }

    throw new MissingBioLabPdfError(classLevel);
  })().catch((err) => {
    delete pdfDocPromises[classLevel];
    throw err;
  });

  pdfDocPromises[classLevel] = promise;
  return promise;
}

/**
 * Renders only the exact cropped diagram/chart/table rectangle from the NCERT PDF page
 * at crisp retina resolution using PDF.js viewport offset transforms.
 */
export async function renderBioVisualImage(
  visual: BioLabVisual,
  targetPixelWidth = 1040
): Promise<RenderedBioVisual> {
  const bucketWidth = targetPixelWidth > 1100 ? 1500 : 1040;
  const cacheKey = `${visual.id}@${bucketWidth}`;

  const cached = renderedImageCache.get(cacheKey);
  if (cached) {
    // Refresh LRU recency
    rememberCache(cacheKey, cached);
    return cached;
  }

  const pending = inFlightRenders.get(cacheKey);
  if (pending) return pending;

  const task = (async () => {
    const doc = await getBioLabPdfDoc(visual.classLevel);
    const page = await doc.getPage(visual.pdfPage);
    const unscaled = page.getViewport({ scale: 1 });

    // Match exact extracted image bounds so auto-masked label coordinates align pixel-for-pixel
    const nx = Math.max(0, visual.crop.x);
    const ny = Math.max(0, visual.crop.y);
    const nw = Math.min(1 - nx, visual.crop.w);
    const nh = Math.min(1 - ny, visual.crop.h);

    const cropWpt = Math.max(40, nw * unscaled.width);
    const cropHpt = Math.max(40, nh * unscaled.height);

    // Clamp max canvas dimension so mobile/WebView GPU memory stays low
    const scaleByW = bucketWidth / cropWpt;
    const maxHeightPx = bucketWidth > 1100 ? 2200 : 1500;
    const scaleByH = maxHeightPx / cropHpt;
    const renderScale = Math.min(3.8, Math.max(1.4, Math.min(scaleByW, scaleByH)));

    const outW = Math.max(1, Math.ceil(cropWpt * renderScale));
    const outH = Math.max(1, Math.ceil(cropHpt * renderScale));

    const cropViewport = page.getViewport({
      scale: renderScale,
      offsetX: -nx * unscaled.width * renderScale,
      offsetY: -ny * unscaled.height * renderScale,
    });

    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not acquire 2D canvas context to render visual.');
    }

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, outW, outH);

    await page.render({
      canvasContext: ctx,
      viewport: cropViewport,
    }).promise;

    let dataUrl = '';
    try {
      dataUrl = canvas.toDataURL('image/webp', 0.92);
      if (!dataUrl.startsWith('data:image/webp')) {
        dataUrl = canvas.toDataURL('image/png');
      }
    } catch {
      dataUrl = canvas.toDataURL('image/png');
    }

    const result: RenderedBioVisual = { dataUrl, width: outW, height: outH };
    rememberCache(cacheKey, result);
    return result;
  })();

  inFlightRenders.set(cacheKey, task);
  try {
    return await task;
  } finally {
    inFlightRenders.delete(cacheKey);
  }
}

export function getCachedBioVisualImage(
  visualId: string,
  targetPixelWidth = 1040
): RenderedBioVisual | null {
  const bucketWidth = targetPixelWidth > 1100 ? 1500 : 1040;
  return renderedImageCache.get(`${visualId}@${bucketWidth}`) ?? null;
}

export function prefetchBioVisual(visual: BioLabVisual): void {
  const cacheKey = `${visual.id}@1040`;
  if (renderedImageCache.has(cacheKey) || inFlightRenders.has(cacheKey)) return;
  void renderBioVisualImage(visual, 1040).catch(() => undefined);
}

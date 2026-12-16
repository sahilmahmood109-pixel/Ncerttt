import { BIO_LAB_PDF_URLS, BioClassLevel, BioLabVisual } from '../data/bioLabData';
import { loadPdfjs, openPdfDocument } from './pdfjsLoader';

export interface RenderedBioVisual {
  dataUrl: string;
  width: number;
  height: number;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const pdfDocPromises: Partial<Record<BioClassLevel, Promise<any>>> = {};
const renderedImageCache = new Map<string, RenderedBioVisual>();
const inFlightRenders = new Map<string, Promise<RenderedBioVisual>>();
const MAX_CACHE_ENTRIES = 60;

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

/**
 * Lazily fetches and caches the Class XI or Class XII NCERT Biology Visual Compendium PDF.
 * Deduplicates concurrent calls and clears failed promises so retry always succeeds.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getBioLabPdfDoc(classLevel: BioClassLevel): Promise<any> {
  const existing = pdfDocPromises[classLevel];
  if (existing) return existing;

  const promise = (async () => {
    const pdfjsLib = await loadPdfjs();
    const url = BIO_LAB_PDF_URLS[classLevel];
    const resp = await fetch(url, { cache: 'force-cache' });
    if (!resp.ok) {
      throw new Error(`Could not load Class ${classLevel} Biology PDF (HTTP ${resp.status}).`);
    }
    const buf = await resp.arrayBuffer();
    return openPdfDocument(pdfjsLib, new Uint8Array(buf));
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

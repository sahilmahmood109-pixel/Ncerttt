import { resolvePublicAssetUrl } from './assetUrl';

export interface PdfEmbeddedImage {
  dataUrl: string;
  format: 'PNG' | 'JPEG';
  width: number;
  height: number;
}

interface LoadedAssetPack {
  buffer: ArrayBuffer;
  dataOffset: number;
  index: Record<string, [number, number]>;
}

const IMG_MARKER_RE = /\[\[IMG:((?:https?:\/\/|\/)[^\]]+)\]\]/g;
const PACKED_IMG_URL_RE =
  /^\/assets\/(sahil-chemistry|sahil-chemistry-sol|sahil-physics|pyq-diagrams)\/([a-z0-9_-]+)\/([^/]+)\.(webp|svg)$/;

const MAX_IMAGE_WIDTH_PX = 1200;
const MAX_IMAGE_HEIGHT_PX = 1600;
const PER_IMAGE_TIMEOUT_MS = 8000;
const JPEG_QUALITY = 0.88;

const chapterPackCache = new Map<string, Promise<LoadedAssetPack>>();

function createTimeoutAbort(timeoutMs: number): {
  signal: AbortSignal;
  clear: () => void;
} {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  return {
    signal: controller.signal,
    clear: () => window.clearTimeout(timer),
  };
}

function loadChapterAssetPack(
  folder: string,
  slug: string,
  timeoutMs = PER_IMAGE_TIMEOUT_MS
): Promise<LoadedAssetPack> {
  const packKey = `${folder}/${slug}`;
  const existing = chapterPackCache.get(packKey);
  if (existing) return existing;

  const url = resolvePublicAssetUrl(`/assets/${folder}/${slug}.bin`);
  const { signal, clear } = createTimeoutAbort(timeoutMs);
  const promise = fetch(url, { signal })
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.arrayBuffer();
    })
    .then((buffer) => {
      if (buffer.byteLength < 4) throw new Error('Invalid asset pack header');
      const view = new DataView(buffer);
      const headerLen = view.getUint32(0, true);
      if (4 + headerLen > buffer.byteLength) {
        throw new Error('Asset pack header exceeds buffer length');
      }
      const headerJson = new TextDecoder().decode(new Uint8Array(buffer, 4, headerLen));
      const index = JSON.parse(headerJson) as Record<string, [number, number]>;
      return { buffer, dataOffset: 4 + headerLen, index };
    })
    .catch((err) => {
      chapterPackCache.delete(packKey);
      throw err;
    })
    .finally(() => {
      clear();
    });

  chapterPackCache.set(packKey, promise);
  return promise;
}

async function fetchImageBlob(url: string, timeoutMs: number): Promise<Blob | null> {
  const packedMatch = url.match(PACKED_IMG_URL_RE);
  if (packedMatch) {
    const [, folder, slug, key, ext] = packedMatch;
    let raceTimer: number | undefined;
    try {
      const pack = await Promise.race([
        loadChapterAssetPack(folder, slug, timeoutMs),
        new Promise<never>((_, reject) => {
          raceTimer = window.setTimeout(() => reject(new Error('Pack load timeout')), timeoutMs);
        }),
      ]);
      const entry = pack.index[key];
      if (entry) {
        const [offset, length] = entry;
        const start = pack.dataOffset + offset;
        if (start >= 0 && start + length <= pack.buffer.byteLength) {
          const slice = new Uint8Array(pack.buffer, start, length);
          const mimeType = ext === 'svg' ? 'image/svg+xml' : 'image/webp';
          return new Blob([slice], { type: mimeType });
        }
      }
    } catch {
      // Fall through to direct fetch in case the file is served unpacked
    } finally {
      if (raceTimer !== undefined) window.clearTimeout(raceTimer);
    }
  }

  const resolvedUrl = resolvePublicAssetUrl(url);
  const { signal, clear } = createTimeoutAbort(timeoutMs);
  try {
    const res = await fetch(resolvedUrl, { signal });
    if (!res.ok) return null;
    const blob = await res.blob();
    return blob.size > 0 ? blob : null;
  } catch {
    return null;
  } finally {
    clear();
  }
}

const SVG_VB_NUM_PATTERN = '[+-]?(?:\\d+\\.?\\d*|\\.\\d+)(?:[eE][+-]?\\d+)?';
const SVG_VIEWBOX_RE = new RegExp(
  `viewBox\\s*=\\s*["']\\s*${SVG_VB_NUM_PATTERN}(?:\\s*,\\s*|\\s+)${SVG_VB_NUM_PATTERN}(?:\\s*,\\s*|\\s+)(${SVG_VB_NUM_PATTERN})(?:\\s*,\\s*|\\s+)(${SVG_VB_NUM_PATTERN})\\s*["']`,
  'i'
);

async function readSvgDimensions(
  blob: Blob
): Promise<{ width: number; height: number; hasExplicitSize: boolean } | null> {
  try {
    const text = await blob.text();
    const viewBoxMatch = text.match(SVG_VIEWBOX_RE);
    const svgOpenTagMatch = text.match(/<svg\b[^>]*>/i);
    const svgOpenTag = svgOpenTagMatch ? svgOpenTagMatch[0] : '';
    const wMatch = svgOpenTag.match(/\bwidth\s*=\s*["']\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)(?:px)?\s*["']/i);
    const hMatch = svgOpenTag.match(/\bheight\s*=\s*["']\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)(?:px)?\s*["']/i);
    const hasExplicitSize = Boolean(wMatch && hMatch);

    if (viewBoxMatch) {
      const w = parseFloat(viewBoxMatch[1]);
      const h = parseFloat(viewBoxMatch[2]);
      if (w > 0 && h > 0) return { width: w, height: h, hasExplicitSize };
    }
    if (wMatch && hMatch) {
      const w = parseFloat(wMatch[1]);
      const h = parseFloat(hMatch[1]);
      if (w > 0 && h > 0) return { width: w, height: h, hasExplicitSize: true };
    }
  } catch {
    // ignore parsing error
  }
  return null;
}

function loadHtmlImage(objectUrl: string, timeoutMs: number): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';

    let settled = false;
    const timer = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      img.onload = null;
      img.onerror = null;
      reject(new Error('Image decode timeout'));
    }, timeoutMs);

    img.onload = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      resolve(img);
    };

    img.onerror = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      reject(new Error('Image decode failed'));
    };

    img.src = objectUrl;
  });
}

async function blobToEmbeddedImage(blob: Blob, sourceUrl: string, timeoutMs: number): Promise<PdfEmbeddedImage | null> {
  const isSvg =
    blob.type === 'image/svg+xml' || /\.svg(?:\?|#|$)/i.test(sourceUrl);

  const objectUrl = URL.createObjectURL(blob);
  try {
    const img = await loadHtmlImage(objectUrl, timeoutMs);
    let srcW = img.naturalWidth || img.width || 0;
    let srcH = img.naturalHeight || img.height || 0;

    if (isSvg) {
      const svgDims = await readSvgDimensions(blob);
      if (svgDims && (!svgDims.hasExplicitSize || srcW <= 0 || srcH <= 0)) {
        srcW = svgDims.width;
        srcH = svgDims.height;
      } else if (srcW <= 0 || srcH <= 0) {
        srcW = 800;
        srcH = 600;
      }
    }

    if (srcW <= 0 || srcH <= 0) return null;

    // For SVGs, upscale slightly if tiny so lines stay sharp when rasterized.
    let targetW = srcW;
    let targetH = srcH;
    if (isSvg && targetW < 600) {
      const upScale = Math.min(2, 600 / targetW);
      targetW *= upScale;
      targetH *= upScale;
    }

    // Cap dimensions to keep PDF file size reasonable while preserving aspect ratio.
    const downScale = Math.min(
      1,
      MAX_IMAGE_WIDTH_PX / targetW,
      MAX_IMAGE_HEIGHT_PX / targetH
    );
    const drawW = Math.max(1, Math.round(targetW * downScale));
    const drawH = Math.max(1, Math.round(targetH * downScale));

    const canvas = document.createElement('canvas');
    canvas.width = drawW;
    canvas.height = drawH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    // Always paint a solid white background so transparent SVGs/PNGs never render black in PDFs.
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, drawW, drawH);
    ctx.drawImage(img, 0, 0, drawW, drawH);

    // Use PNG for SVGs and compact diagrams (crisp lines); JPEG for larger raster images.
    const usePng = isSvg || drawW * drawH <= 220000;
    const format: 'PNG' | 'JPEG' = usePng ? 'PNG' : 'JPEG';
    const dataUrl = usePng
      ? canvas.toDataURL('image/png')
      : canvas.toDataURL('image/jpeg', JPEG_QUALITY);

    return {
      dataUrl,
      format,
      width: drawW,
      height: drawH,
    };
  } catch {
    return null;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

async function loadSinglePdfImage(url: string): Promise<PdfEmbeddedImage | null> {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return null;
  }
  const deadline = Date.now() + PER_IMAGE_TIMEOUT_MS;
  try {
    const remainingFetchMs = Math.max(500, deadline - Date.now());
    const blob = await fetchImageBlob(url, remainingFetchMs);
    if (!blob) return null;

    const remainingDecodeMs = Math.max(500, deadline - Date.now());
    return await blobToEmbeddedImage(blob, url, remainingDecodeMs);
  } catch {
    return null;
  }
}

/**
 * Extracts all `[[IMG:...]]` URLs present in a text string.
 */
export function extractImageUrls(text: string): string[] {
  if (!text) return [];
  const urls: string[] = [];
  IMG_MARKER_RE.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = IMG_MARKER_RE.exec(text)) !== null) {
    if (match[1]) {
      urls.push(match[1].trim());
    }
  }
  return urls;
}

/**
 * Preloads and converts diagram images into PDF-safe PNG/JPEG data URLs.
 * Never throws: any failed or timed-out image is simply omitted from the returned Map.
 */
export async function preloadPdfImages(
  urls: string[],
  concurrency = 6
): Promise<Map<string, PdfEmbeddedImage>> {
  const result = new Map<string, PdfEmbeddedImage>();
  const uniqueUrls = Array.from(new Set(urls.map((u) => u.trim()).filter(Boolean)));
  if (uniqueUrls.length === 0) return result;

  const workerCount = Math.max(1, Math.min(concurrency, uniqueUrls.length));
  let nextIndex = 0;

  const runWorker = async () => {
    while (nextIndex < uniqueUrls.length) {
      const currentIdx = nextIndex++;
      const url = uniqueUrls[currentIdx];
      const embedded = await loadSinglePdfImage(url);
      if (embedded) {
        result.set(url, embedded);
      }
    }
  };

  await Promise.all(Array.from({ length: workerCount }, () => runWorker()));
  return result;
}

import { loadPdfLib } from './pdfLibLoader';
import {
  ATTACHED_NCERT_PDFS,
  ChunkProgressItem,
  LineWiseChapter,
  LineWisePage,
  LineWiseSubject,
} from '../types/linewise';
import { postApiJson, resolveApiUrl } from './apiUrl';

const CHUNK_PAGE_SIZE = 4;

export interface PdfChunkPayload {
  chunkIndex: number;
  startPage: number;
  endPage: number;
  pageCount: number;
  pdfBase64: string;
}

function uint8ToBase64(bytes: Uint8Array): string {
  let binary = '';
  const step = 0x8000;
  for (let i = 0; i < bytes.length; i += step) {
    const slice = bytes.subarray(i, Math.min(i + step, bytes.length));
    binary += String.fromCharCode(...slice);
  }
  return btoa(binary);
}

/**
 * Infers chapter number and friendly title from standard NCERT PDF filenames (e.g. `kebo104.pdf`, `lech102.pdf`, `Chapter 5 Morphology.pdf`).
 */
export function inferChapterMetaFromFilename(
  fileName: string,
  fallbackIndex: number
): { chapterNumber: number; title: string; classLevel?: 11 | 12; subject?: LineWiseSubject } {
  const lower = fileName.toLowerCase();

  // Check NCERT Biology Class 11 official code pattern: kebo101 .. kebo119
  const keboMatch = lower.match(/kebo1(\d{2})/);
  if (keboMatch) {
    const chNum = Number(keboMatch[1]);
    const attached = ATTACHED_NCERT_PDFS.find((p) => p.chapterNumber === chNum);
    return {
      chapterNumber: chNum,
      title: attached?.title || `Biology Chapter ${chNum}`,
      classLevel: 11,
      subject: 'Biology',
    };
  }

  // NCERT Biology Class 12 code pattern: lebo101 .. lebo116
  const leboMatch = lower.match(/lebo1(\d{2})/);
  if (leboMatch) {
    const chNum = Number(leboMatch[1]);
    return {
      chapterNumber: chNum,
      title: `Class 12 Biology Chapter ${chNum}`,
      classLevel: 12,
      subject: 'Biology',
    };
  }

  // NCERT Chemistry/Physics codes (kech/lech/keph/leph)
  const ncertCodeMatch = lower.match(/([kl])e(ch|ph)[12](\d{2})/);
  if (ncertCodeMatch) {
    const cls = ncertCodeMatch[1] === 'l' ? 12 : 11;
    const subj: LineWiseSubject = ncertCodeMatch[2] === 'ch' ? 'Chemistry' : 'Physics';
    const chNum = Number(ncertCodeMatch[3]);
    return {
      chapterNumber: chNum,
      title: `${subj} Chapter ${chNum}`,
      classLevel: cls,
      subject: subj,
    };
  }

  const chMatch = fileName.match(/(?:ch(?:apter)?[\s._-]*)(\d{1,2})/i);
  const chapterNumber = chMatch ? Number(chMatch[1]) : fallbackIndex;
  const cleanedName = fileName
    .replace(/\.pdf$/i, '')
    .replace(/\(\d+\)/g, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  return {
    chapterNumber: Math.max(1, Math.min(50, chapterNumber || 1)),
    title: cleanedName || `Chapter ${chapterNumber || 1}`,
  };
}

export function buildChapterId(
  subject: LineWiseSubject,
  classLevel: 11 | 12,
  chapterNumber: number
): string {
  const numStr = String(Math.max(1, Math.min(50, Math.round(chapterNumber)))).padStart(2, '0');
  return `${subject.toLowerCase()}-${classLevel}-ch${numStr}`;
}

/**
 * Splits a PDF ArrayBuffer into 4-page PDF base64 chunks using `pdf-lib`.
 */
export async function splitPdfInto4PageChunks(
  pdfBytes: ArrayBuffer | Uint8Array
): Promise<{ totalPages: number; chunks: PdfChunkPayload[] }> {
  const { PDFDocument } = await loadPdfLib();
  const srcDoc = await PDFDocument.load(pdfBytes, { ignoreEncryption: true });
  const totalPages = srcDoc.getPageCount();
  if (totalPages === 0) {
    throw new Error('The PDF contains 0 readable pages.');
  }

  const chunks: PdfChunkPayload[] = [];
  let chunkIndex = 0;

  for (let startIdx = 0; startIdx < totalPages; startIdx += CHUNK_PAGE_SIZE) {
    const endIdx = Math.min(startIdx + CHUNK_PAGE_SIZE, totalPages);
    const pageIndices: number[] = [];
    for (let i = startIdx; i < endIdx; i++) {
      pageIndices.push(i);
    }

    const chunkDoc = await PDFDocument.create();
    const copiedPages = await chunkDoc.copyPages(srcDoc, pageIndices);
    for (const p of copiedPages) {
      chunkDoc.addPage(p);
    }

    const chunkBytes = await chunkDoc.save();
    chunks.push({
      chunkIndex,
      startPage: startIdx + 1,
      endPage: endIdx,
      pageCount: pageIndices.length,
      pdfBase64: uint8ToBase64(chunkBytes),
    });
    chunkIndex += 1;
  }

  return { totalPages, chunks };
}

export async function loadPdfBytesFromSource(source: {
  file?: File;
  assetUrl?: string;
}): Promise<ArrayBuffer> {
  let bytes: ArrayBuffer;
  if (source.file) {
    bytes = await source.file.arrayBuffer();
  } else if (source.assetUrl) {
    const url = resolveApiUrl(source.assetUrl);
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) {
      throw new Error(`Could not fetch attached PDF (${res.status}).`);
    }
    bytes = await res.arrayBuffer();
  } else {
    throw new Error('No PDF file or asset URL provided.');
  }

  const headerSlice = new Uint8Array(bytes, 0, Math.min(32, bytes.byteLength));
  const headerText = String.fromCharCode(...headerSlice);
  if (!headerText.includes('%PDF-')) {
    throw new Error('File could not be read as a valid PDF document.');
  }
  return bytes;
}

interface ExtractChunkApiResponse {
  detectedChapterTitle?: string;
  pages?: LineWisePage[];
  error?: string;
  usage?: {
    requestId: string;
    model: string;
    subjectScope: string;
    promptTokens: number;
    outputTokens: number;
    totalTokens: number;
    latencyMs: number;
    pacificDateKey: string;
    status: 'success' | 'rate_limited' | 'error';
    httpStatus: number;
  };
}

/**
 * Extracts all 4-page chunks of a PDF sequentially via `/api/linewise/extract-chunk`,
 * reporting live per-chunk progress and merging all pages into one `LineWiseChapter`.
 */
export async function extractPdfToLineWiseChapter(params: {
  chapterId: string;
  classLevel: 11 | 12;
  subject: LineWiseSubject;
  chapterNumber: number;
  title: string;
  file?: File;
  assetUrl?: string;
  signal?: AbortSignal;
  onSplitReady?: (totalPages: number, initialChunks: ChunkProgressItem[]) => void;
  onChunkChange?: (chunkIndex: number, patch: Partial<ChunkProgressItem>) => void;
  onUsage?: (usage: NonNullable<ExtractChunkApiResponse['usage']>) => void;
}): Promise<LineWiseChapter> {
  const rawBytes = await loadPdfBytesFromSource({
    file: params.file,
    assetUrl: params.assetUrl,
  });

  if (params.signal?.aborted) {
    throw new DOMException('Cancelled', 'AbortError');
  }

  const { totalPages, chunks } = await splitPdfInto4PageChunks(rawBytes);

  const initialChunkProgress: ChunkProgressItem[] = chunks.map((c) => ({
    chunkIndex: c.chunkIndex,
    startPage: c.startPage,
    endPage: c.endPage,
    status: 'pending',
  }));
  params.onSplitReady?.(totalPages, initialChunkProgress);

  const collectedPages: LineWisePage[] = [];
  let detectedTitle = '';

  for (const chunk of chunks) {
    if (params.signal?.aborted) {
      throw new DOMException('Cancelled', 'AbortError');
    }

    params.onChunkChange?.(chunk.chunkIndex, { status: 'processing', error: undefined });

    const res = await postApiJson<ExtractChunkApiResponse>(
      '/api/linewise/extract-chunk',
      {
        pdfBase64: chunk.pdfBase64,
        classLevel: params.classLevel,
        subject: params.subject,
        chapterNumber: params.chapterNumber,
        chapterTitle: params.title,
        startPageNo: chunk.startPage,
        chunkPageCount: chunk.pageCount,
      },
      {
        signal: params.signal,
        timeoutMs: 110000,
      }
    );

    if (res.data?.usage) {
      params.onUsage?.(res.data.usage);
    }

    if (!res.ok || !Array.isArray(res.data?.pages) || res.data.pages.length === 0) {
      const errMsg = res.data?.error || `Chunk pages ${chunk.startPage}–${chunk.endPage} failed.`;
      params.onChunkChange?.(chunk.chunkIndex, { status: 'error', error: errMsg });
      throw new Error(errMsg);
    }

    if (!detectedTitle && res.data.detectedChapterTitle) {
      const candidate = res.data.detectedChapterTitle.trim();
      if (candidate.length >= 3 && !/^unit\s+\d/i.test(candidate)) {
        detectedTitle = candidate;
      }
    }

    collectedPages.push(...res.data.pages);
    params.onChunkChange?.(chunk.chunkIndex, {
      status: 'done',
      pages: res.data.pages,
    });
  }

  // Sort strictly by pageNo and deduplicate
  const byPageNo = new Map<number, LineWisePage>();
  for (const page of collectedPages) {
    byPageNo.set(page.pageNo, page);
  }
  const sortedPages = Array.from(byPageNo.values()).sort((a, b) => a.pageNo - b.pageNo);

  const finalTitle =
    params.title && !/^chapter\s+\d+$/i.test(params.title) && !/^kebo|lebo/i.test(params.title)
      ? params.title
      : detectedTitle || params.title;

  return {
    chapterId: params.chapterId,
    classLevel: params.classLevel,
    subject: params.subject,
    chapterNumber: params.chapterNumber,
    title: finalTitle,
    pages: sortedPages,
    updatedAtIso: new Date().toISOString(),
  };
}

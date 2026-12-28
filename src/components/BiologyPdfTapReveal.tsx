import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { User } from 'firebase/auth';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  FileUp,
  Hand,
  ListChecks,
  Loader2,
  Maximize2,
  Minimize2,
  MousePointerClick,
  PanelRightClose,
  PanelRightOpen,
  Redo2,
  RotateCcw,
  Sparkles,
  SquareDashedMousePointer,
  Trash2,
  Undo2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  AiMaskIntensity,
  BIOLOGY_PDF_CHAPTERS,
  BiologyPdfChapter,
  PdfMaskBox,
  PdfMaskColor,
  PersistedChapterPdfMasks,
  createEmptyChapterPdfMasks,
  loadLocalChapterPdfMasks,
  saveLocalChapterPdfMasks,
} from '../data/biologyPdfChapters';
import {
  RecordAiUsageLogInput,
  loadUserPdfMasksFromCloud,
  upsertUserPdfMasksInCloud,
} from '../utils/cloudSync';
import { postApiJson } from '../utils/apiUrl';
import { useBackButtonLayer } from '../utils/backNavigation';
import {
  ExtractedPdfPageText,
  NormalizedHighlightRect,
  PageWordSpan,
  boxesOverlapSignificantly,
  extractPageWordSpans,
  formatNumberedPageLines,
  resolvePhraseToBoxes,
  resolveVoiceCueToHighlightRects,
} from '../utils/pdfTextMatcher';
import {
  ActiveVoiceHighlight,
  BiologyPageVoiceBar,
  PageTextBundle,
} from './BiologyPageVoiceBar';

type InteractionMode = 'study' | 'tap-word' | 'draw';
type MaskLayerFilter = 'all' | 'ai-ncert' | 'user';

interface BiologyPdfTapRevealProps {
  authUser?: User | null;
  authUserId?: string | null;
  onRecordApiUsage?: (usage: RecordAiUsageLogInput) => void;
}

interface CustomUploadedChapter {
  id: string;
  title: string;
  fileName: string;
  buffer: ArrayBuffer;
  uploadedAt?: string;
}

const CUSTOM_PDF_IDB_NAME = 'kyn_custom_bio_pdfs_v1';
const CUSTOM_PDF_IDB_STORE = 'uploads';
const MAX_CUSTOM_PDF_BYTES = 50 * 1024 * 1024;

function openCustomPdfIdb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(CUSTOM_PDF_IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(CUSTOM_PDF_IDB_STORE)) {
          db.createObjectStore(CUSTOM_PDF_IDB_STORE, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function loadAllCustomPdfsFromIdb(): Promise<CustomUploadedChapter[]> {
  const db = await openCustomPdfIdb();
  if (!db) return [];
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(CUSTOM_PDF_IDB_STORE, 'readonly');
      const req = tx.objectStore(CUSTOM_PDF_IDB_STORE).getAll();
      req.onsuccess = () => {
        const rows = Array.isArray(req.result) ? (req.result as CustomUploadedChapter[]) : [];
        db.close();
        resolve(rows.filter((r) => r && typeof r.id === 'string' && r.buffer instanceof ArrayBuffer && r.buffer.byteLength >= 5));
      };
      req.onerror = () => {
        db.close();
        resolve([]);
      };
      tx.onabort = () => {
        db.close();
        resolve([]);
      };
    } catch {
      db.close();
      resolve([]);
    }
  });
}

async function saveCustomPdfToIdb(entry: CustomUploadedChapter): Promise<void> {
  const db = await openCustomPdfIdb();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(CUSTOM_PDF_IDB_STORE, 'readwrite');
      tx.objectStore(CUSTOM_PDF_IDB_STORE).put(entry);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
      tx.onabort = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

async function deleteCustomPdfFromIdb(id: string): Promise<void> {
  const db = await openCustomPdfIdb();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(CUSTOM_PDF_IDB_STORE, 'readwrite');
      tx.objectStore(CUSTOM_PDF_IDB_STORE).delete(id);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
      tx.onabort = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

const COLOR_STYLES: Record<
  PdfMaskColor,
  {
    label: string;
    swatch: string;
    maskedBg: string;
    revealedBg: string;
    textAccent: string;
  }
> = {
  emerald: {
    label: 'Emerald',
    swatch: 'bg-emerald-600',
    maskedBg:
      'bg-[#065f46] hover:bg-[#047857] border-[#10b981]/80 text-emerald-50 shadow-[0_1px_3px_rgba(0,0,0,0.28)]',
    revealedBg:
      'bg-emerald-500/[0.08] border-emerald-600/75 hover:bg-emerald-500/[0.15]',
    textAccent: 'text-emerald-700 dark:text-emerald-400',
  },
  rose: {
    label: 'High-Yield',
    swatch: 'bg-rose-600',
    maskedBg:
      'bg-[#9f1239] hover:bg-[#be123c] border-[#fb7185]/80 text-rose-50 shadow-[0_1px_3px_rgba(0,0,0,0.28)]',
    revealedBg:
      'bg-rose-500/[0.08] border-rose-600/75 hover:bg-rose-500/[0.15]',
    textAccent: 'text-rose-700 dark:text-rose-400',
  },
  amber: {
    label: 'Amber',
    swatch: 'bg-amber-600',
    maskedBg:
      'bg-[#92400e] hover:bg-[#b45309] border-[#fbbf24]/80 text-amber-50 shadow-[0_1px_3px_rgba(0,0,0,0.28)]',
    revealedBg:
      'bg-amber-500/[0.09] border-amber-600/80 hover:bg-amber-500/[0.16]',
    textAccent: 'text-amber-700 dark:text-amber-400',
  },
  sky: {
    label: 'Blue',
    swatch: 'bg-sky-600',
    maskedBg:
      'bg-[#075985] hover:bg-[#0369a1] border-[#38bdf8]/80 text-sky-50 shadow-[0_1px_3px_rgba(0,0,0,0.28)]',
    revealedBg:
      'bg-sky-500/[0.08] border-sky-600/75 hover:bg-sky-500/[0.15]',
    textAccent: 'text-sky-700 dark:text-sky-400',
  },
  slate: {
    label: 'Ink',
    swatch: 'bg-zinc-800',
    maskedBg:
      'bg-[#18181b] hover:bg-[#27272a] border-zinc-500/80 text-zinc-100 shadow-[0_1px_3px_rgba(0,0,0,0.32)]',
    revealedBg:
      'bg-zinc-500/[0.08] border-zinc-500/75 hover:bg-zinc-500/[0.15]',
    textAccent: 'text-zinc-700 dark:text-zinc-300',
  },
};

const ALL_COLORS: PdfMaskColor[] = ['emerald', 'rose', 'amber', 'sky', 'slate'];

function normalizeChapterKey(name: string): string {
  const slug = name
    .toLowerCase()
    .replace(/\.pdf$/i, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 42);
  return `custom-pdf-${slug || 'doc'}`;
}

export const BiologyPdfTapReveal: React.FC<BiologyPdfTapRevealProps> = ({
  authUser,
  authUserId,
  onRecordApiUsage,
}) => {
  const [selectedChapterId, setSelectedChapterId] = useState<string>(
    BIOLOGY_PDF_CHAPTERS[0].id,
  );
  const [customUploads, setCustomUploads] = useState<CustomUploadedChapter[]>([]);

  // Restore user's previously uploaded PDFs from IndexedDB on mount
  useEffect(() => {
    let active = true;
    void loadAllCustomPdfsFromIdb().then((saved) => {
      if (active && saved.length > 0) {
        setCustomUploads((prev) => {
          const existingIds = new Set(prev.map((c) => c.id));
          const merged = [...prev];
          for (const item of saved) {
            if (!existingIds.has(item.id)) merged.push(item);
          }
          return merged;
        });
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const activeBuiltInChapter: BiologyPdfChapter | null = useMemo(
    () => BIOLOGY_PDF_CHAPTERS.find((c) => c.id === selectedChapterId) ?? null,
    [selectedChapterId],
  );
  const activeCustomChapter: CustomUploadedChapter | null = useMemo(
    () => customUploads.find((c) => c.id === selectedChapterId) ?? null,
    [customUploads, selectedChapterId],
  );

  const activeTitle = activeBuiltInChapter
    ? `${activeBuiltInChapter.code} · ${activeBuiltInChapter.title}`
    : activeCustomChapter?.title ?? 'NCERT Biology PDF';

  // PDF.js runtime state
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pdfjsRef = useRef<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [pdfDoc, setPdfDoc] = useState<any | null>(null);
  const [numPages, setNumPages] = useState<number>(activeBuiltInChapter?.pageCount ?? 1);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [loadingPdf, setLoadingPdf] = useState<boolean>(true);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [renderingPage, setRenderingPage] = useState<boolean>(false);

  // Extracted text & resolved curated boxes per page
  const [pageTexts, setPageTexts] = useState<Record<number, ExtractedPdfPageText>>({});
  const pageTextsRef = useRef<Record<number, ExtractedPdfPageText>>({});
  pageTextsRef.current = pageTexts;
  const [curatedBoxesByPage, setCuratedBoxesByPage] = useState<Record<number, PdfMaskBox[]>>({});

  // Persisted chapter masks (user masks + AI masks + dismissed seeds + overrides + mastered)
  const [chapterData, setChapterData] = useState<PersistedChapterPdfMasks>(() =>
    loadLocalChapterPdfMasks(BIOLOGY_PDF_CHAPTERS[0].id),
  );
  const [undoStack, setUndoStack] = useState<PersistedChapterPdfMasks[]>([]);
  const [redoStack, setRedoStack] = useState<PersistedChapterPdfMasks[]>([]);
  const cloudSyncTimerRef = useRef<number | null>(null);

  // Study / Interaction controls
  const [mode, setMode] = useState<InteractionMode>('study');
  const [layerFilter, setLayerFilter] = useState<MaskLayerFilter>('all');
  const [activeBrushColor, setActiveBrushColor] = useState<PdfMaskColor>('amber');
  const [peekMode, setPeekMode] = useState<boolean>(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [peekingId, setPeekingId] = useState<string | null>(null);
  const [selectedMaskId, setSelectedMaskId] = useState<string | null>(null);
  const [pdfReloadNonce, setPdfReloadNonce] = useState<number>(0);

  // Viewer controls
  const [zoomScale, setZoomScale] = useState<number>(1);
  const [fullscreen, setFullscreen] = useState<boolean>(false);
  const [showInspector, setShowInspector] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1280 : true,
  );

  useBackButtonLayer(fullscreen, () => setFullscreen(false));
  const [canvasDims, setCanvasDims] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const [viewportNonce, setViewportNonce] = useState<number>(0);
  const lastStageWidthRef = useRef<number>(0);

  // AI Auto-Mask state
  const [aiIntensity, setAiIntensity] = useState<AiMaskIntensity>('standard');
  const [aiLoadingPage, setAiLoadingPage] = useState<boolean>(false);
  const [aiBatchProgress, setAiBatchProgress] = useState<{
    current: number;
    total: number;
  } | null>(null);
  const aiCancelRef = useRef<boolean>(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  // Audio-synced live NCERT line highlight state & published audio pages set
  const [activeVoiceHighlight, setActiveVoiceHighlight] =
    useState<ActiveVoiceHighlight | null>(null);
  const [publishedAudioPages, setPublishedAudioPages] = useState<Set<number>>(new Set());
  const lastScrolledCueRef = useRef<string>('');

  // Draw-rectangle drag state
  const [draftRect, setDraftRect] = useState<{
    startX: number;
    startY: number;
    currX: number;
    currY: number;
  } | null>(null);

  const stageContainerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Auto-dismiss subtle status message
  useEffect(() => {
    if (!statusBanner) return;
    const t = window.setTimeout(() => setStatusBanner(null), 3400);
    return () => window.clearTimeout(t);
  }, [statusBanner]);

  const selectedChapterIdRef = useRef(selectedChapterId);
  const pendingCloudSyncRef = useRef<{ uid: string; chapterId: string; data: PersistedChapterPdfMasks } | null>(null);

  // Persist chapterData locally + debounced cloud sync
  const updateChapterData = useCallback(
    (
      updater: (prev: PersistedChapterPdfMasks) => PersistedChapterPdfMasks,
      recordUndo = true,
    ) => {
      setChapterData((prev) => {
        const next: PersistedChapterPdfMasks = {
          ...updater(prev),
          updatedAt: new Date().toISOString(),
        };
        if (recordUndo) {
          setUndoStack((u) => [...u.slice(-24), prev]);
          setRedoStack([]);
        }
        saveLocalChapterPdfMasks(next);

        if (authUserId) {
          if (cloudSyncTimerRef.current) {
            window.clearTimeout(cloudSyncTimerRef.current);
          }
          const uid = authUserId;
          pendingCloudSyncRef.current = { uid, chapterId: next.chapterId, data: next };
          cloudSyncTimerRef.current = window.setTimeout(() => {
            cloudSyncTimerRef.current = null;
            const pending = pendingCloudSyncRef.current;
            pendingCloudSyncRef.current = null;
            if (!pending) return;
            void upsertUserPdfMasksInCloud(pending.uid, pending.chapterId, pending.data);
          }, 1200);
        }

        return next;
      });
    },
    [authUserId],
  );

  // Flush pending cloud sync and cancel active AI masking on unmount
  useEffect(() => {
    return () => {
      aiCancelRef.current = true;
      if (cloudSyncTimerRef.current) {
        window.clearTimeout(cloudSyncTimerRef.current);
        cloudSyncTimerRef.current = null;
      }
      const pending = pendingCloudSyncRef.current;
      pendingCloudSyncRef.current = null;
      if (pending) {
        void upsertUserPdfMasksInCloud(pending.uid, pending.chapterId, pending.data).catch(
          () => undefined,
        );
      }
    };
  }, []);

  // Load local + Firestore masks when switching chapter or user signs in
  useEffect(() => {
    if (selectedChapterIdRef.current !== selectedChapterId) {
      aiCancelRef.current = true;
      selectedChapterIdRef.current = selectedChapterId;
      setAiLoadingPage(false);
      setAiBatchProgress(null);
    }
    const local = loadLocalChapterPdfMasks(selectedChapterId);
    setChapterData(local);
    setUndoStack([]);
    setRedoStack([]);
    setRevealedIds({});
    setSelectedMaskId(null);
    setAiError(null);

    if (!authUserId) return;
    let cancelled = false;
    void loadUserPdfMasksFromCloud(authUserId, selectedChapterId).then((remote) => {
      if (cancelled || !remote) return;
      const localTs = Date.parse(local.updatedAt || '0') || 0;
      const remoteTs = Date.parse(remote.updatedAt || '0') || 0;
      if (remoteTs > localTs) {
        setChapterData(remote);
        saveLocalChapterPdfMasks(remote);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [selectedChapterId, authUserId]);

  // Load PDF document via pdfjs-dist
  useEffect(() => {
    let cancelled = false;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let loadedDoc: any = null;

    const loadDoc = async () => {
      setPdfDoc(null);
      setCanvasDims({ w: 0, h: 0 });
      setLoadingPdf(true);
      setPdfError(null);
      setPageTexts({});
      pageTextsRef.current = {};
      setCuratedBoxesByPage({});
      setCurrentPage(1);

      try {
        const { loadPdfjs, openPdfDocument } = await import('../utils/pdfjsLoader');
        const pdfjsLib = await loadPdfjs();
        if (cancelled) return;
        pdfjsRef.current = pdfjsLib;

        let dataBytes: Uint8Array;
        if (activeCustomChapter) {
          dataBytes = new Uint8Array(activeCustomChapter.buffer.slice(0));
        } else if (activeBuiltInChapter) {
          const { resolvePublicAssetUrl } = await import('../utils/assetUrl');
          const resp = await fetch(resolvePublicAssetUrl(activeBuiltInChapter.pdfUrl), {
            cache: 'no-cache',
          });
          if (!resp.ok) {
            throw new Error(`Could not load chapter PDF (HTTP ${resp.status}).`);
          }
          const buf = await resp.arrayBuffer();
          dataBytes = new Uint8Array(buf);
        } else {
          throw new Error('Selected Biology chapter PDF was not found.');
        }

        if (cancelled) return;
        loadedDoc = await openPdfDocument(pdfjsLib, dataBytes);
        if (cancelled) {
          loadedDoc.destroy?.();
          return;
        }

        setPdfDoc(loadedDoc);
        setNumPages(loadedDoc.numPages || 1);
      } catch (err) {
        if (!cancelled) {
          setPdfError(
            err instanceof Error ? err.message : 'Unable to load NCERT PDF right now.',
          );
        }
      } finally {
        if (!cancelled) {
          setLoadingPdf(false);
        }
      }
    };

    void loadDoc();

    return () => {
      cancelled = true;
      if (loadedDoc && typeof loadedDoc.destroy === 'function') {
        try {
          loadedDoc.destroy();
        } catch {
          // ignore
        }
      }
    };
  }, [activeBuiltInChapter, activeCustomChapter, pdfReloadNonce]);

  // Re-measure only when container WIDTH actually changes (prevents mobile address-bar scroll flashes!)
  useEffect(() => {
    let resizeTimer: number | null = null;
    const onResize = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        const nextW = stageContainerRef.current?.clientWidth ?? window.innerWidth;
        if (Math.abs(nextW - lastStageWidthRef.current) > 8) {
          lastStageWidthRef.current = nextW;
          setViewportNonce((n) => n + 1);
        }
      }, 180);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      if (resizeTimer) window.clearTimeout(resizeTimer);
    };
  }, []);

  useEffect(() => {
    const t = window.setTimeout(() => {
      lastStageWidthRef.current = stageContainerRef.current?.clientWidth ?? 0;
      setViewportNonce((n) => n + 1);
    }, 60);
    return () => window.clearTimeout(t);
  }, [fullscreen, showInspector]);

  // Render active page canvas AND extract word bounding boxes
  useEffect(() => {
    if (loadingPdf || !pdfDoc || !canvasRef.current || !stageContainerRef.current) return;
    let cancelled = false;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let renderTask: any = null;

    const renderActivePage = async () => {
      setRenderingPage(true);
      try {
        const page = await pdfDoc.getPage(currentPage);
        if (cancelled) return;

        const rawStageW = stageContainerRef.current?.clientWidth ?? 720;
        lastStageWidthRef.current = rawStageW;
        const containerW = Math.max(280, rawStageW - 24);
        const unscaled = page.getViewport({ scale: 1 });
        const maxDisplayW = fullscreen ? Math.min(containerW, 1080) : Math.min(containerW, 880);
        const fitScale = maxDisplayW / unscaled.width;
        const displayScale = fitScale * zoomScale;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const renderViewport = page.getViewport({ scale: displayScale * dpr });

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const cssW = Math.floor(renderViewport.width / dpr);
        const cssH = Math.floor(renderViewport.height / dpr);

        canvas.width = Math.floor(renderViewport.width);
        canvas.height = Math.floor(renderViewport.height);
        canvas.style.width = `${cssW}px`;
        canvas.style.height = `${cssH}px`;
        setCanvasDims({ w: cssW, h: cssH });

        renderTask = page.render({
          canvasContext: ctx,
          viewport: renderViewport,
        });
        await renderTask.promise;
        if (cancelled) return;

        // Extract word bounding boxes once per page
        if (!pageTextsRef.current[currentPage] && pdfjsRef.current) {
          const extracted = await extractPageWordSpans(
            pdfjsRef.current,
            page,
            currentPage,
          );
          if (cancelled) return;
          pageTextsRef.current = { ...pageTextsRef.current, [currentPage]: extracted };
          setPageTexts((prev) => ({ ...prev, [currentPage]: extracted }));

          // Resolve curated NCERT seeds for this page immediately
          if (activeBuiltInChapter) {
            const pageSeeds = activeBuiltInChapter.curatedSeeds.filter(
              (s) => s.page === currentPage,
            );
            const resolved: PdfMaskBox[] = [];
            for (const seed of pageSeeds) {
              const boxes = resolvePhraseToBoxes(seed.phrase, extracted.words, {
                idPrefix: seed.id,
                page: currentPage,
                hint: seed.hint,
                reason: seed.reason,
                source: 'curated',
                color: seed.color ?? 'emerald',
                occurrence: seed.occurrence,
              });
              resolved.push(...boxes);
            }
            setCuratedBoxesByPage((prev) => ({ ...prev, [currentPage]: resolved }));
          }
        }
      } catch (err) {
        // Only ignore expected PDF.js cancellation during rapid zoom/page switching
        const errName = (err as { name?: string } | null)?.name;
        if (!cancelled && errName !== 'RenderingCancelledException') {
          setPdfError(
            err instanceof Error
              ? err.message
              : 'Could not render this NCERT page. Tap Retry to reload.',
          );
        }
      } finally {
        if (!cancelled) {
          setRenderingPage(false);
        }
      }
    };

    void renderActivePage();

    return () => {
      cancelled = true;
      if (renderTask && typeof renderTask.cancel === 'function') {
        try {
          renderTask.cancel();
        } catch {
          // ignore
        }
      }
    };
  }, [loadingPdf, pdfDoc, currentPage, zoomScale, viewportNonce, activeBuiltInChapter, fullscreen]);

  // Combine curated + AI + user masks for the active page
  const activePageMasks = useMemo<PdfMaskBox[]>(() => {
    const dismissed = new Set(chapterData.dismissedSeedIds);
    const aiReplaced = new Set(chapterData.aiReplacedPages ?? []);
    const overrides = chapterData.maskOverrides ?? {};

    const curated = aiReplaced.has(currentPage)
      ? []
      : (curatedBoxesByPage[currentPage] ?? []).filter((m) => !dismissed.has(m.id));
    const ai = chapterData.aiMasks.filter((m) => m.page === currentPage);
    const user = chapterData.userMasks.filter((m) => m.page === currentPage);

    const merged = [...curated, ...ai, ...user].map((m) => {
      const ov = overrides[m.id];
      if (!ov) return m;
      return {
        ...m,
        color: ov.color ?? m.color,
        hint: ov.hint !== undefined ? ov.hint : m.hint,
      };
    });

    const filtered = merged.filter((m) => {
      if (layerFilter === 'ai-ncert') return m.source === 'curated' || m.source === 'ai';
      if (layerFilter === 'user') return m.source === 'user';
      return true;
    });

    // Sort in reading order (top to bottom, left to right)
    return filtered.sort((a, b) =>
      Math.abs(a.y - b.y) > 0.012 ? a.y - b.y : a.x - b.x,
    );
  }, [chapterData, curatedBoxesByPage, currentPage, layerFilter]);

  const pageMaskCountMap = useMemo(() => {
    const map: Record<number, number> = {};
    const dismissed = new Set(chapterData.dismissedSeedIds);
    const dismissedBase = new Set(
      chapterData.dismissedSeedIds.map((id) => id.replace(/_l\d+$/, '')),
    );
    const aiReplaced = new Set(chapterData.aiReplacedPages ?? []);

    if (activeBuiltInChapter) {
      for (const seed of activeBuiltInChapter.curatedSeeds) {
        if (
          aiReplaced.has(seed.page) ||
          dismissed.has(seed.id) ||
          dismissedBase.has(seed.id)
        ) {
          continue;
        }
        map[seed.page] = (map[seed.page] ?? 0) + 1;
      }
    }
    for (const m of chapterData.aiMasks) {
      map[m.page] = (map[m.page] ?? 0) + 1;
    }
    for (const m of chapterData.userMasks) {
      map[m.page] = (map[m.page] ?? 0) + 1;
    }
    return map;
  }, [activeBuiltInChapter, chapterData]);

  const pageRevealedCount = useMemo(
    () => activePageMasks.filter((m) => Boolean(revealedIds[m.id])).length,
    [activePageMasks, revealedIds],
  );
  const allPageRevealed =
    activePageMasks.length > 0 && pageRevealedCount === activePageMasks.length;

  const selectedMask = useMemo(
    () => activePageMasks.find((m) => m.id === selectedMaskId) ?? null,
    [activePageMasks, selectedMaskId],
  );

  // Actions
  const handleToggleMaskReveal = useCallback((id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const handleToggleRevealPage = useCallback(() => {
    const nextReveal = !allPageRevealed;
    setRevealedIds((prev) => {
      const next = { ...prev };
      for (const m of activePageMasks) {
        next[m.id] = nextReveal;
      }
      return next;
    });
  }, [activePageMasks, allPageRevealed]);

  const handleDeleteMask = useCallback(
    (mask: PdfMaskBox) => {
      updateChapterData((prev) => {
        if (mask.source === 'curated') {
          return {
            ...prev,
            dismissedSeedIds: Array.from(new Set([...prev.dismissedSeedIds, mask.id])),
          };
        }
        if (mask.source === 'ai') {
          return {
            ...prev,
            aiMasks: prev.aiMasks.filter((m) => m.id !== mask.id),
          };
        }
        return {
          ...prev,
          userMasks: prev.userMasks.filter((m) => m.id !== mask.id),
        };
      });
      if (selectedMaskId === mask.id) {
        setSelectedMaskId(null);
      }
    },
    [updateChapterData, selectedMaskId],
  );

  const handleUpdateMaskMeta = useCallback(
    (mask: PdfMaskBox, patch: { color?: PdfMaskColor; hint?: string }) => {
      updateChapterData((prev) => {
        if (mask.source === 'user') {
          return {
            ...prev,
            userMasks: prev.userMasks.map((m) =>
              m.id === mask.id ? { ...m, ...patch } : m,
            ),
          };
        }
        if (mask.source === 'ai') {
          return {
            ...prev,
            aiMasks: prev.aiMasks.map((m) =>
              m.id === mask.id ? { ...m, ...patch } : m,
            ),
          };
        }
        return {
          ...prev,
          maskOverrides: {
            ...(prev.maskOverrides ?? {}),
            [mask.id]: {
              ...(prev.maskOverrides?.[mask.id] ?? {}),
              ...patch,
            },
          },
        };
      });
    },
    [updateChapterData],
  );

  const handleToggleMastered = useCallback(
    (maskId: string) => {
      updateChapterData((prev) => {
        const has = prev.masteredIds.includes(maskId);
        return {
          ...prev,
          masteredIds: has
            ? prev.masteredIds.filter((id) => id !== maskId)
            : [...prev.masteredIds, maskId],
        };
      }, false);
    },
    [updateChapterData],
  );

  const handleUndo = useCallback(() => {
    if (undoStack.length === 0) return;
    if (cloudSyncTimerRef.current) {
      window.clearTimeout(cloudSyncTimerRef.current);
      cloudSyncTimerRef.current = null;
    }
    pendingCloudSyncRef.current = null;
    const prevSnapshot = undoStack[undoStack.length - 1];
    setUndoStack((u) => u.slice(0, -1));
    setRedoStack((r) => [...r, chapterData]);
    setChapterData(prevSnapshot);
    saveLocalChapterPdfMasks(prevSnapshot);
    if (authUserId) {
      void upsertUserPdfMasksInCloud(authUserId, prevSnapshot.chapterId, prevSnapshot);
    }
  }, [undoStack, chapterData, authUserId]);

  const handleRedo = useCallback(() => {
    if (redoStack.length === 0) return;
    if (cloudSyncTimerRef.current) {
      window.clearTimeout(cloudSyncTimerRef.current);
      cloudSyncTimerRef.current = null;
    }
    pendingCloudSyncRef.current = null;
    const nextSnapshot = redoStack[redoStack.length - 1];
    setRedoStack((r) => r.slice(0, -1));
    setUndoStack((u) => [...u, chapterData]);
    setChapterData(nextSnapshot);
    saveLocalChapterPdfMasks(nextSnapshot);
    if (authUserId) {
      void upsertUserPdfMasksInCloud(authUserId, nextSnapshot.chapterId, nextSnapshot);
    }
  }, [redoStack, chapterData, authUserId]);

  const handleResetChapterDefaults = useCallback(() => {
    const fresh = createEmptyChapterPdfMasks(selectedChapterId);
    updateChapterData(() => fresh);
    setRevealedIds({});
    setSelectedMaskId(null);
    setStatusBanner('Restored default NCERT masks for this chapter.');
  }, [selectedChapterId, updateChapterData]);

  // Tap-Word-to-Mask handler
  const handleTapWord = useCallback(
    (word: PageWordSpan) => {
      const padX = 0.004;
      const padY = 0.0025;
      const newMask: PdfMaskBox = {
        id: `usr_w_${currentPage}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        page: currentPage,
        x: Math.max(0, Math.round((word.x - padX) * 10000) / 10000),
        y: Math.max(0, Math.round((word.y - padY) * 10000) / 10000),
        w: Math.min(1, Math.round((word.w + padX * 2) * 10000) / 10000),
        h: Math.min(1, Math.round((word.h + padY * 2) * 10000) / 10000),
        text: word.text,
        hint: 'Custom mask',
        source: 'user',
        color: activeBrushColor,
        createdAt: new Date().toISOString(),
      };

      // If this word already sits inside an existing user mask, remove it (toggle behavior!)
      const existing = activePageMasks.find((m) => boxesOverlapSignificantly(m, newMask));
      if (existing) {
        handleDeleteMask(existing);
        return;
      }

      updateChapterData((prev) => ({
        ...prev,
        userMasks: [...prev.userMasks, newMask],
      }));
      setSelectedMaskId(newMask.id);
    },
    [currentPage, activeBrushColor, activePageMasks, handleDeleteMask, updateChapterData],
  );

  // Draw-Rectangle pointer handlers
  const getNormalizedPoint = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = overlayRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) return null;
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    return { x, y };
  };

  const handleDrawPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (mode !== 'draw' || e.button !== 0) return;
    // Don't start drawing if clicking an existing mask box button
    if ((e.target as HTMLElement).closest('[data-mask-box="true"]')) return;
    const pt = getNormalizedPoint(e);
    if (!pt) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDraftRect({ startX: pt.x, startY: pt.y, currX: pt.x, currY: pt.y });
  };

  const handleDrawPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draftRect) return;
    const pt = getNormalizedPoint(e);
    if (!pt) return;
    setDraftRect((prev) => (prev ? { ...prev, currX: pt.x, currY: pt.y } : null));
  };

  const handleDrawPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draftRect) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    const minX = Math.min(draftRect.startX, draftRect.currX);
    const minY = Math.min(draftRect.startY, draftRect.currY);
    const w = Math.abs(draftRect.currX - draftRect.startX);
    const h = Math.abs(draftRect.currY - draftRect.startY);
    setDraftRect(null);

    if (w < 0.012 || h < 0.008) return;

    // Auto-capture underlying NCERT words covered by this box so the inspector shows the hidden text!
    const words = pageTexts[currentPage]?.words ?? [];
    const coveredWords = words.filter((wd) => {
      const cx = wd.x + wd.w * 0.5;
      const cy = wd.y + wd.h * 0.5;
      return cx >= minX && cx <= minX + w && cy >= minY && cy <= minY + h;
    });
    const capturedText = coveredWords
      .map((wd) => wd.text)
      .join(' ')
      .trim()
      .slice(0, 180);

    const newMask: PdfMaskBox = {
      id: `usr_b_${currentPage}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      page: currentPage,
      x: Math.round(minX * 10000) / 10000,
      y: Math.round(minY * 10000) / 10000,
      w: Math.round(w * 10000) / 10000,
      h: Math.round(h * 10000) / 10000,
      text: capturedText || 'Diagram / Custom Region',
      hint: capturedText ? 'My masked point' : 'Diagram label',
      source: 'user',
      color: activeBrushColor,
      createdAt: new Date().toISOString(),
    };

    updateChapterData((prev) => ({
      ...prev,
      userMasks: [...prev.userMasks, newMask],
    }));
    setSelectedMaskId(newMask.id);
    setStatusBanner('Custom mask added! Switch to Study Mode to test yourself.');
  };

  const handleDrawPointerCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draftRect) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    setDraftRect(null);
  };

  // Helper to get/extract text for any page (used by AI Page, AI Full Chapter & Hinglish Voice)
  const ensurePageText = useCallback(
    async (pageNum: number): Promise<ExtractedPdfPageText | null> => {
      if (pageTextsRef.current[pageNum]) return pageTextsRef.current[pageNum];
      if (!pdfDoc || !pdfjsRef.current) return null;
      const page = await pdfDoc.getPage(pageNum);
      const extracted = await extractPageWordSpans(pdfjsRef.current, page, pageNum);
      pageTextsRef.current = { ...pageTextsRef.current, [pageNum]: extracted };
      setPageTexts((prev) => ({ ...prev, [pageNum]: extracted }));
      return extracted;
    },
    [pdfDoc],
  );

  const getVoicePageLines = useCallback(
    async (pageNum: number): Promise<PageTextBundle> => {
      const extracted = await ensurePageText(pageNum);
      if (!extracted) return { pageText: '', numberedLines: '' };
      return {
        pageText: extracted.plainText,
        numberedLines: formatNumberedPageLines(extracted.words),
      };
    },
    [ensurePageText],
  );

  // Render any PDF page to a compact JPEG base64 snapshot for Gemini Vision fallback (scanned/handwritten PDFs)
  const renderPageToJpegBase64 = useCallback(
    async (pageNum: number): Promise<string | null> => {
      if (!pdfDoc) return null;
      try {
        const page = await pdfDoc.getPage(pageNum);
        const unscaled = page.getViewport({ scale: 1 });
        const targetWidth = Math.min(1100, Math.max(720, unscaled.width * 1.5));
        const scale = targetWidth / Math.max(1, unscaled.width);
        const viewport = page.getViewport({ scale });

        const offscreen = document.createElement('canvas');
        offscreen.width = Math.max(1, Math.floor(viewport.width));
        offscreen.height = Math.max(1, Math.floor(viewport.height));
        const ctx = offscreen.getContext('2d');
        if (!ctx) return null;

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, offscreen.width, offscreen.height);

        const task = page.render({ canvasContext: ctx, viewport });
        await task.promise;

        const dataUrl = offscreen.toDataURL('image/jpeg', 0.76);
        const commaIdx = dataUrl.indexOf(',');
        return commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : null;
      } catch {
        return null;
      }
    },
    [pdfDoc],
  );

  // Run Gemini AI Auto-Mask on a single page (text mode for digital PDFs, automatic Vision fallback for scanned/handwritten PDFs)
  const runAiMaskForPage = useCallback(
    async (
      pageNum: number,
      intensity: AiMaskIntensity,
    ): Promise<{ added: number; visionUsed?: boolean; error?: string }> => {
      const targetChapterId = selectedChapterIdRef.current;
      const extracted = await ensurePageText(pageNum);
      if (selectedChapterIdRef.current !== targetChapterId) {
        return { added: 0 };
      }
      const plainText = (extracted?.plainText ?? '').trim();
      const hasDigitalText = Boolean(extracted && plainText.length >= 25 && extracted.words.length >= 5);

      type AutoMaskApiResponse = {
        items?: {
          phrase: string;
          hint: string;
          reason: string;
          color: PdfMaskColor;
          box?: { x: number; y: number; w: number; h: number };
        }[];
        visionMode?: boolean;
        error?: string;
        usage?: RecordAiUsageLogInput;
      };

      const runVisionMasking = async (): Promise<{
        boxes: PdfMaskBox[];
        error?: string;
      }> => {
        const pageImageBase64 = await renderPageToJpegBase64(pageNum);
        if (!pageImageBase64) {
          return {
            boxes: [],
            error: 'Could not capture page image for AI Vision masking. You can still use Draw Mask.',
          };
        }

        const visionRes = await postApiJson<AutoMaskApiResponse>(
          '/api/pdf-auto-mask',
          {
            chapterTitle: activeTitle,
            pageNumber: pageNum,
            pageText: '',
            pageImageBase64,
            pageImageMimeType: 'image/jpeg',
            intensity,
          },
          { timeoutMs: 48000 },
        );
        const vPayload = visionRes.data ?? {};
        if (vPayload.usage && onRecordApiUsage) {
          onRecordApiUsage(vPayload.usage);
        }
        if (!visionRes.ok) {
          return {
            boxes: [],
            error: vPayload.error || `AI Vision Auto-Mask failed (HTTP ${visionRes.status}).`,
          };
        }

        const vItems = Array.isArray(vPayload.items) ? vPayload.items : [];
        const boxes: PdfMaskBox[] = [];
        for (let i = 0; i < vItems.length; i++) {
          const item = vItems[i];
          if (!item.box) continue;
          const candidate: PdfMaskBox = {
            id: `ai_v_p${pageNum}_${Date.now()}_${i}`,
            page: pageNum,
            x: item.box.x,
            y: item.box.y,
            w: item.box.w,
            h: item.box.h,
            text: item.phrase,
            hint: item.hint,
            reason: item.reason,
            source: 'ai',
            color: item.color ?? 'emerald',
          };
          if (!boxes.some((ex) => boxesOverlapSignificantly(ex, candidate))) {
            boxes.push(candidate);
          }
        }
        if (boxes.length === 0) {
          return {
            boxes: [],
            error: 'No high-yield maskable terms were found on this page. Use Draw Mask for manual regions.',
          };
        }
        return { boxes };
      };

      let resolvedBoxes: PdfMaskBox[] = [];
      let visionUsed = false;

      if (hasDigitalText && extracted) {
        const result = await postApiJson<AutoMaskApiResponse>(
          '/api/pdf-auto-mask',
          {
            chapterTitle: activeTitle,
            pageNumber: pageNum,
            pageText: plainText.slice(0, 11500),
            intensity,
          },
          { timeoutMs: 42000 },
        );

        const payload = result.data ?? {};

        if (payload.usage && onRecordApiUsage) {
          onRecordApiUsage(payload.usage);
        }

        if (!result.ok) {
          return {
            added: 0,
            error: payload.error || `AI Auto-Mask failed (HTTP ${result.status}).`,
          };
        }

        const items = Array.isArray(payload.items) ? payload.items : [];
        for (let i = 0; i < items.length; i++) {
          const item = items[i];
          const boxes = resolvePhraseToBoxes(item.phrase, extracted.words, {
            idPrefix: `ai_p${pageNum}_${Date.now()}_${i}`,
            page: pageNum,
            hint: item.hint,
            reason: item.reason,
            source: 'ai',
            color: item.color ?? 'emerald',
          });
          for (const box of boxes) {
            if (!resolvedBoxes.some((ex) => boxesOverlapSignificantly(ex, box))) {
              resolvedBoxes.push(box);
            }
          }
        }

        // If font encoding prevented verbatim text coordinate matching, automatically fall back to Vision mode
        if (resolvedBoxes.length === 0) {
          const fallback = await runVisionMasking();
          if (fallback.boxes.length > 0) {
            resolvedBoxes = fallback.boxes;
            visionUsed = true;
          } else {
            return {
              added: 0,
              error:
                fallback.error ||
                'AI returned points that could not be matched to text coordinates on this page.',
            };
          }
        }
      } else {
        // Scanned / image-only / handwritten PDF page -> Vision mode directly!
        const visionOut = await runVisionMasking();
        if (visionOut.boxes.length === 0) {
          return {
            added: 0,
            visionUsed: true,
            error: visionOut.error || 'Not enough readable content on this page.',
          };
        }
        resolvedBoxes = visionOut.boxes;
        visionUsed = true;
      }

      if (selectedChapterIdRef.current !== targetChapterId) {
        return { added: 0, visionUsed, error: undefined };
      }

      updateChapterData((prev) => ({
        ...prev,
        aiMasks: [
          ...prev.aiMasks.filter((m) => m.page !== pageNum),
          ...resolvedBoxes,
        ],
        aiReplacedPages: Array.from(new Set([...(prev.aiReplacedPages ?? []), pageNum])),
      }));

      // Hide newly generated masks so the student can immediately recall them
      setRevealedIds((prev) => {
        const next = { ...prev };
        for (const b of resolvedBoxes) {
          delete next[b.id];
        }
        return next;
      });

      return { added: resolvedBoxes.length, visionUsed };
    },
    [ensurePageText, renderPageToJpegBase64, activeTitle, onRecordApiUsage, updateChapterData],
  );

  const handleAiMaskCurrentPage = async () => {
    if (aiLoadingPage || aiBatchProgress) return;
    const targetChapterId = selectedChapterIdRef.current;
    setAiError(null);
    setAiLoadingPage(true);
    try {
      const res = await runAiMaskForPage(currentPage, aiIntensity);
      if (selectedChapterIdRef.current !== targetChapterId) return;
      if (res.error) {
        setAiError(res.error);
      } else {
        setStatusBanner(
          res.visionUsed
            ? `AI Vision masked ${res.added} high-yield points on scanned Page ${currentPage}.`
            : `AI masked ${res.added} NEET high-yield points on Page ${currentPage}.`,
        );
      }
    } catch (err) {
      if (selectedChapterIdRef.current !== targetChapterId) return;
      setAiError(err instanceof Error ? err.message : 'AI Auto-Mask request failed.');
    } finally {
      if (selectedChapterIdRef.current === targetChapterId) {
        setAiLoadingPage(false);
      }
    }
  };

  const handleAiMaskWholeChapter = async () => {
    if (aiLoadingPage || aiBatchProgress || !pdfDoc) return;
    const targetChapterId = selectedChapterIdRef.current;
    setAiError(null);
    aiCancelRef.current = false;
    let totalAdded = 0;
    let maskedPages = 0;
    let consecutiveHardErrors = 0;
    let lastErrorMsg = '';
    const total = numPages;
    setAiBatchProgress({ current: 0, total });

    try {
      for (let p = 1; p <= total; p++) {
        if (aiCancelRef.current || selectedChapterIdRef.current !== targetChapterId) break;
        setAiBatchProgress({ current: p, total });
        const res = await runAiMaskForPage(p, aiIntensity);
        if (aiCancelRef.current || selectedChapterIdRef.current !== targetChapterId) break;
        if (res.error) {
          lastErrorMsg = res.error;
          // Stop early only on hard server/auth/quota failures, NOT on blank/cover pages
          const isHardFailure = /quota|api key|429|500|502|503|timeout|network/i.test(res.error);
          if (isHardFailure) {
            consecutiveHardErrors += 1;
            if (consecutiveHardErrors >= 2) {
              setAiError(res.error);
              break;
            }
          }
          continue;
        }
        consecutiveHardErrors = 0;
        if (res.added > 0) {
          totalAdded += res.added;
          maskedPages += 1;
        }
      }
      if (!aiCancelRef.current && selectedChapterIdRef.current === targetChapterId) {
        if (totalAdded > 0) {
          setStatusBanner(
            `AI Auto-Mask complete! Masked ${totalAdded} high-yield points across ${maskedPages}/${total} pages.`,
          );
        } else if (lastErrorMsg) {
          setAiError(lastErrorMsg);
        } else {
          setAiError('Could not find maskable points in this PDF. Try Draw Mask mode.');
        }
      }
    } catch (err) {
      if (selectedChapterIdRef.current !== targetChapterId) return;
      setAiError(err instanceof Error ? err.message : 'AI Chapter masking interrupted.');
    } finally {
      if (selectedChapterIdRef.current === targetChapterId) {
        setAiBatchProgress(null);
      }
    }
  };

  // Upload custom local PDF (works on web + Android content:// pickers + persists in IndexedDB)
  const handleUploadLocalPdf = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setAiError(null);

    if (file.size <= 0) {
      setAiError('The selected file is empty. Please choose a valid PDF file.');
      return;
    }
    if (file.size > MAX_CUSTOM_PDF_BYTES) {
      setAiError('PDF is larger than 50 MB. Please choose a smaller or compressed PDF.');
      return;
    }

    try {
      const buf = await file.arrayBuffer();
      const { extractValidPdfBytes } = await import('../utils/pdfjsLoader');
      const validBytes = extractValidPdfBytes(new Uint8Array(buf));
      if (!validBytes) {
        setAiError('Please select a valid PDF file (.pdf). The chosen file is missing a PDF header.');
        return;
      }

      const cleanBuffer = validBytes.buffer.slice(
        validBytes.byteOffset,
        validBytes.byteOffset + validBytes.byteLength,
      );
      const safeName = file.name && file.name.trim() ? file.name.trim() : 'Uploaded_Notes.pdf';
      const id = normalizeChapterKey(safeName);
      const cleanTitle = safeName.replace(/\.pdf$/i, '').replace(/[_-]+/g, ' ').trim();
      const entry: CustomUploadedChapter = {
        id,
        title: cleanTitle || 'Uploaded Biology PDF',
        fileName: safeName.toLowerCase().endsWith('.pdf') ? safeName : `${safeName}.pdf`,
        buffer: cleanBuffer,
        uploadedAt: new Date().toISOString(),
      };

      await saveCustomPdfToIdb(entry);

      setCustomUploads((prev) => {
        const filtered = prev.filter((c) => c.id !== id);
        return [...filtered, entry];
      });
      setSelectedChapterId(id);
      setPdfReloadNonce((n) => n + 1);
      setStatusBanner(
        `Saved "${entry.title}"! Tap "AI Mask Page" (works on digital & scanned PDFs) or Draw Mask.`,
      );
    } catch (err) {
      setAiError(
        err instanceof Error
          ? `Could not open uploaded PDF: ${err.message}`
          : 'Could not read the selected PDF file. Please try again.',
      );
    }
  };

  const handleRemoveCustomUpload = async (customId: string) => {
    await deleteCustomPdfFromIdb(customId);
    setCustomUploads((prev) => prev.filter((c) => c.id !== customId));
    if (selectedChapterId === customId) {
      setSelectedChapterId(BIOLOGY_PDF_CHAPTERS[0].id);
    }
    setStatusBanner('Removed uploaded PDF from this device.');
  };

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight' && currentPage < numPages) {
        e.preventDefault();
        setCurrentPage((p) => Math.min(numPages, p + 1));
      } else if (e.key === 'ArrowLeft' && currentPage > 1) {
        e.preventDefault();
        setCurrentPage((p) => Math.max(1, p - 1));
      } else if (e.key === 'Escape') {
        if (draftRect) setDraftRect(null);
        else if (selectedMaskId) setSelectedMaskId(null);
        else if (fullscreen) setFullscreen(false);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentPage, numPages, draftRect, selectedMaskId, fullscreen, handleUndo, handleRedo]);

  const currentPageWords = pageTexts[currentPage]?.words ?? [];
  const totalChapterMasks = Object.values(pageMaskCountMap).reduce((s, n) => s + n, 0);
  const masteredSet = useMemo(() => new Set(chapterData.masteredIds), [chapterData.masteredIds]);

  // Group built-in Class XI chapters by NCERT Unit for crisp chapter dropdown navigation
  const chaptersByUnit = useMemo(() => {
    const groups: { unitTitle: string; chapters: BiologyPdfChapter[] }[] = [];
    for (const ch of BIOLOGY_PDF_CHAPTERS) {
      const existing = groups.find((g) => g.unitTitle === ch.unitTitle);
      if (existing) {
        existing.chapters.push(ch);
      } else {
        groups.push({ unitTitle: ch.unitTitle, chapters: [ch] });
      }
    }
    return groups;
  }, []);

  const activeBuiltInIdx = useMemo(
    () => BIOLOGY_PDF_CHAPTERS.findIndex((c) => c.id === selectedChapterId),
    [selectedChapterId],
  );

  // Resolve live audio cue to exact, strictly non-overlapping PDF line highlight rectangle(s)
  const activeVoiceHighlightRects = useMemo<NormalizedHighlightRect[]>(() => {
    if (
      !activeVoiceHighlight ||
      activeVoiceHighlight.pageNumber !== currentPage ||
      currentPageWords.length === 0
    ) {
      return [];
    }
    return resolveVoiceCueToHighlightRects(
      activeVoiceHighlight.anchorQuote,
      activeVoiceHighlight.spokenText,
      activeVoiceHighlight.progressFrac,
      currentPageWords,
      {
        lineStart: activeVoiceHighlight.lineStart,
        lineEnd: activeVoiceHighlight.lineEnd,
      },
    );
  }, [activeVoiceHighlight, currentPage, currentPageWords]);

  // Unified left-margin reading rail spanning all active highlighted lines cleanly
  const activeVoiceHighlightRail = useMemo(() => {
    if (activeVoiceHighlightRects.length === 0) return null;
    const minX = Math.min(...activeVoiceHighlightRects.map((r) => r.x));
    const minY = Math.min(...activeVoiceHighlightRects.map((r) => r.y));
    const maxY = Math.max(...activeVoiceHighlightRects.map((r) => r.y + r.h));
    return {
      left: Math.max(0.005, minX - 0.011),
      top: minY,
      height: Math.max(0.008, maxY - minY),
    };
  }, [activeVoiceHighlightRects]);

  // Gentle auto-scroll to keep the currently explained NCERT line visible while audio plays
  useEffect(() => {
    if (
      !activeVoiceHighlight ||
      !activeVoiceHighlight.isPlaying ||
      activeVoiceHighlight.pageNumber !== currentPage ||
      activeVoiceHighlightRects.length === 0 ||
      canvasDims.h <= 0 ||
      !stageContainerRef.current
    ) {
      return;
    }
    const cueSig = `${currentPage}::${activeVoiceHighlight.cueIndex}`;
    if (lastScrolledCueRef.current === cueSig) return;
    lastScrolledCueRef.current = cueSig;

    const container = stageContainerRef.current;
    const firstRect = activeVoiceHighlightRects[0];
    const linePixelY = firstRect.y * canvasDims.h + 20;
    const viewTop = container.scrollTop;
    const viewBottom = viewTop + container.clientHeight;

    if (linePixelY < viewTop + 48 || linePixelY > viewBottom - 72) {
      const targetScroll = Math.max(0, linePixelY - container.clientHeight * 0.38);
      container.scrollTo({ top: targetScroll, behavior: 'smooth' });
    }
  }, [activeVoiceHighlight, activeVoiceHighlightRects, canvasDims.h, currentPage]);

  return (
    <div
      className={
        fullscreen
          ? 'fixed inset-0 z-50 bg-[#F7F8FA] dark:bg-[#0B0B0D] pt-safe pb-safe flex flex-col overflow-hidden'
          : 'space-y-4'
      }
    >
      {/* Hidden local PDF uploader */}
      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf,.pdf"
        onChange={handleUploadLocalPdf}
        className="hidden"
      />

      {/* Chapter Header & Mode Switcher */}
      <div
        className={
          fullscreen
            ? 'px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] flex flex-wrap items-center justify-between gap-3 shrink-0'
            : 'rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] p-4 sm:p-5 space-y-4'
        }
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 w-full">
          <div className="space-y-1 min-w-0">
            {!fullscreen && (
              <div className="text-xs text-zinc-500 dark:text-zinc-400 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span className="font-medium text-emerald-700 dark:text-emerald-400">
                  NCERT Biology PDF
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {activeBuiltInChapter
                    ? `${activeBuiltInChapter.classLevel} · ${activeBuiltInChapter.unitTitle}`
                    : 'Custom Uploaded PDF'}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {numPages} Pages · {totalChapterMasks} Masked Points
                </span>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1 max-w-full">
                {activeBuiltInIdx >= 0 && (
                  <button
                    type="button"
                    disabled={activeBuiltInIdx <= 0}
                    onClick={() => {
                      if (activeBuiltInIdx > 0) {
                        setSelectedChapterId(BIOLOGY_PDF_CHAPTERS[activeBuiltInIdx - 1].id);
                      }
                    }}
                    title="Previous NCERT Biology chapter"
                    aria-label="Previous chapter"
                    className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-[#18181C] text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-35 cursor-pointer shrink-0"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                )}

                <select
                  value={selectedChapterId}
                  onChange={(e) => setSelectedChapterId(e.target.value)}
                  aria-label="Select Biology PDF chapter"
                  className="px-3 py-1.5 text-sm font-semibold rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-[#18181C] text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 max-w-[280px] sm:max-w-[380px] truncate"
                >
                  {chaptersByUnit.map((group) => (
                    <optgroup key={group.unitTitle} label={`Class XI · ${group.unitTitle}`}>
                      {group.chapters.map((ch) => (
                        <option key={ch.id} value={ch.id}>
                          {ch.code} · {ch.title} ({ch.pageCount}p)
                        </option>
                      ))}
                    </optgroup>
                  ))}
                  {customUploads.length > 0 && (
                    <optgroup label="My Uploaded PDFs">
                      {customUploads.map((u) => (
                        <option key={u.id} value={u.id}>
                          PDF · {u.title}
                        </option>
                      ))}
                    </optgroup>
                  )}
                </select>

                {activeBuiltInIdx >= 0 && (
                  <button
                    type="button"
                    disabled={activeBuiltInIdx >= BIOLOGY_PDF_CHAPTERS.length - 1}
                    onClick={() => {
                      if (activeBuiltInIdx < BIOLOGY_PDF_CHAPTERS.length - 1) {
                        setSelectedChapterId(BIOLOGY_PDF_CHAPTERS[activeBuiltInIdx + 1].id);
                      }
                    }}
                    title="Next NCERT Biology chapter"
                    aria-label="Next chapter"
                    className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-[#18181C] text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-35 cursor-pointer shrink-0"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181C] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileUp className="w-3.5 h-3.5" />
                <span>Upload PDF</span>
              </button>

              {activeCustomChapter && (
                <button
                  type="button"
                  onClick={() => void handleRemoveCustomUpload(activeCustomChapter.id)}
                  title="Remove this uploaded PDF from device"
                  className="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-rose-500/35 bg-rose-500/10 text-rose-700 dark:text-rose-300 hover:bg-rose-500/20 transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Remove</span>
                </button>
              )}
            </div>
          </div>

          {/* 3-Mode Interactive Switcher */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div
              role="group"
              aria-label="PDF interaction mode"
              className="inline-flex items-center gap-0.5 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800"
            >
              <button
                type="button"
                onClick={() => setMode('study')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
                  mode === 'study'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                <Eye className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Study (Tap)</span>
              </button>

              <button
                type="button"
                onClick={() => setMode('tap-word')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
                  mode === 'tap-word'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                <MousePointerClick className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span>Tap Word</span>
              </button>

              <button
                type="button"
                onClick={() => setMode('draw')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
                  mode === 'draw'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                <SquareDashedMousePointer className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                <span>Draw Mask</span>
              </button>
            </div>

            {fullscreen && (
              <button
                type="button"
                onClick={() => setFullscreen(false)}
                className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                title="Exit Fullscreen (Esc)"
              >
                <Minimize2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* AI Auto-Mask & Study Controls Row */}
        {!fullscreen && (
          <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-3">
            {/* Gemini AI Auto-Mask Cluster */}
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={aiIntensity}
                onChange={(e) => setAiIntensity(e.target.value as AiMaskIntensity)}
                aria-label="AI mask density"
                className="px-2.5 py-1.5 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] text-zinc-700 dark:text-zinc-300 focus:outline-none"
              >
                <option value="essential">AI Density: Essential (8–12)</option>
                <option value="standard">AI Density: Standard (14–20)</option>
                <option value="hardcore">AI Density: Hardcore NEET (22–32)</option>
              </select>

              <button
                type="button"
                disabled={loadingPdf || aiLoadingPage || Boolean(aiBatchProgress)}
                onClick={handleAiMaskCurrentPage}
                className="px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 disabled:opacity-50 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {aiLoadingPage ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Sparkles className="w-3.5 h-3.5" />
                )}
                <span>{aiLoadingPage ? 'AI Scanning Page...' : `AI Mask Page ${currentPage}`}</span>
              </button>

              {aiBatchProgress ? (
                <button
                  type="button"
                  onClick={() => {
                    aiCancelRef.current = true;
                  }}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span className="font-mono tabular-nums">
                    AI Page {aiBatchProgress.current}/{aiBatchProgress.total} · Stop
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled={loadingPdf || aiLoadingPage}
                  onClick={handleAiMaskWholeChapter}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg border border-emerald-500/40 bg-emerald-500/[0.08] text-emerald-800 dark:text-emerald-300 hover:bg-emerald-500/[0.15] disabled:opacity-50 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>AI Mask Full Chapter</span>
                </button>
              )}
            </div>

            {/* Study & Mask Controls */}
            <div className="flex flex-wrap items-center gap-2">
              {mode !== 'study' && (
                <div className="flex items-center gap-1 px-2 py-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C]">
                  <span className="text-[11px] text-zinc-500 dark:text-zinc-400 mr-1">
                    Color:
                  </span>
                  {ALL_COLORS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setActiveBrushColor(c)}
                      title={COLOR_STYLES[c].label}
                      className={`w-4 h-4 rounded-full ${COLOR_STYLES[c].swatch} transition-transform cursor-pointer ${
                        activeBrushColor === c
                          ? 'ring-2 ring-offset-2 ring-zinc-900 dark:ring-zinc-100 dark:ring-offset-zinc-900 scale-110'
                          : 'opacity-70 hover:opacity-100'
                      }`}
                    />
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={handleToggleRevealPage}
                disabled={activePageMasks.length === 0}
                className="px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181C] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800 disabled:opacity-40 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {allPageRevealed ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>Mask Page</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    <span>Reveal Page</span>
                  </>
                )}
              </button>

              {mode === 'study' && (
                <button
                  type="button"
                  onClick={() => setPeekMode((p) => !p)}
                  title="When enabled, press and hold any mask to peek at the answer; releasing hides it again."
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                    peekMode
                      ? 'border-emerald-500/50 bg-emerald-500/12 text-emerald-800 dark:text-emerald-300'
                      : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181C] text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800'
                  }`}
                >
                  <Hand className="w-3.5 h-3.5" />
                  <span>{peekMode ? 'Hold-to-Peek On' : 'Peek Hold'}</span>
                </button>
              )}

              <select
                value={layerFilter}
                onChange={(e) => setLayerFilter(e.target.value as MaskLayerFilter)}
                aria-label="Filter mask layer"
                className="px-2.5 py-1.5 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181C] text-zinc-700 dark:text-zinc-300 focus:outline-none"
              >
                <option value="all">Layer: All Masks</option>
                <option value="ai-ncert">Layer: AI &amp; NCERT Only</option>
                <option value="user">Layer: My Custom Only</option>
              </select>

              <div className="inline-flex items-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181C] overflow-hidden">
                <button
                  type="button"
                  disabled={undoStack.length === 0}
                  onClick={handleUndo}
                  title="Undo mask edit (Ctrl+Z)"
                  className="p-1.5 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-35 cursor-pointer"
                >
                  <Undo2 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={redoStack.length === 0}
                  onClick={handleRedo}
                  title="Redo mask edit (Ctrl+Shift+Z)"
                  className="p-1.5 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-35 border-l border-zinc-200 dark:border-zinc-800 cursor-pointer"
                >
                  <Redo2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mode Hint / Status / Error Banner */}
      {aiError && (
        <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 flex items-center justify-between gap-3 text-xs text-rose-700 dark:text-rose-300">
          <span>{aiError}</span>
          <button
            type="button"
            onClick={() => setAiError(null)}
            className="p-1 hover:text-rose-900 dark:hover:text-rose-100 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {statusBanner && (
        <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs text-emerald-800 dark:text-emerald-300 flex items-center justify-between gap-2">
          <span>{statusBanner}</span>
          <button
            type="button"
            onClick={() => setStatusBanner(null)}
            className="p-0.5 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {!loadingPdf && !pdfError && !renderingPage && mode === 'tap-word' && currentPageWords.length === 0 && (
        <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-900 dark:text-amber-200 flex flex-wrap items-center justify-between gap-2">
          <span>
            This page is a scanned/image page without selectable text. Use <strong>Draw Mask</strong> to drag boxes anywhere, or tap <strong>AI Mask Page</strong> (Vision AI).
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMode('draw')}
              className="px-2.5 py-1 rounded-md bg-amber-600 text-white font-medium hover:bg-amber-700 cursor-pointer"
            >
              Switch to Draw Mask
            </button>
            <button
              type="button"
              disabled={aiLoadingPage || Boolean(aiBatchProgress)}
              onClick={handleAiMaskCurrentPage}
              className="px-2.5 py-1 rounded-md border border-amber-600/40 bg-white dark:bg-zinc-900 text-amber-900 dark:text-amber-200 font-medium hover:bg-amber-50 dark:hover:bg-zinc-800 cursor-pointer disabled:opacity-50"
            >
              AI Mask Page
            </button>
          </div>
        </div>
      )}

      {/* Main Two-Zone Workspace: PDF Canvas Stage + Collapsible Mask Inspector */}
      <div
        className={`flex flex-col xl:flex-row gap-4 ${
          fullscreen ? 'flex-1 min-h-0 p-3 sm:p-4 overflow-hidden' : ''
        }`}
      >
        {/* LEFT / PRIMARY ZONE: Interactive NCERT PDF Stage */}
        <div
          className={`flex-1 min-w-0 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] flex flex-col overflow-hidden ${
            fullscreen ? 'h-full' : ''
          }`}
        >
          {/* Compact PDF Sub-Toolbar (Page Nav + Zoom + Inspector Toggle) */}
          <div className="px-3.5 py-2.5 border-b border-zinc-200 dark:border-zinc-800/90 bg-zinc-50/70 dark:bg-[#16161A] flex flex-wrap items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="p-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-40 cursor-pointer"
                aria-label="Previous PDF page"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="px-2 text-xs font-mono tabular-nums text-zinc-700 dark:text-zinc-200">
                Page {currentPage} / {numPages}
              </span>
              <button
                type="button"
                disabled={currentPage >= numPages}
                onClick={() => setCurrentPage((p) => Math.min(numPages, p + 1))}
                className="p-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-40 cursor-pointer"
                aria-label="Next PDF page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              <span className="hidden sm:inline text-xs text-zinc-400 mx-1">·</span>
              <span className="hidden sm:inline text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                {pageRevealedCount}/{activePageMasks.length} revealed
              </span>
            </div>

            {/* Active Mode Guide */}
            <div className="hidden md:flex items-center text-[11px] text-zinc-500 dark:text-zinc-400">
              {mode === 'study'
                ? peekMode
                  ? 'Press & hold any mask to peek at hidden NCERT text'
                  : 'Tap any colored mask on the PDF to reveal · Tap again to re-hide'
                : mode === 'tap-word'
                ? 'Tap any NCERT word on the page to instantly mask or unmask it'
                : 'Drag anywhere on the PDF (text, tables, or diagrams) to draw a custom mask'}
            </div>

            {/* Zoom + Fullscreen + Inspector Toggle */}
            <div className="flex items-center gap-1.5">
              <div className="inline-flex items-center rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setZoomScale((z) => Math.max(0.75, Math.round((z - 0.15) * 100) / 100))}
                  className="p-1.5 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                  title="Zoom out"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomScale(1)}
                  className="px-2 py-1 text-[11px] font-mono tabular-nums text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 border-x border-zinc-200 dark:border-zinc-800 cursor-pointer"
                  title="Reset zoom"
                >
                  {Math.round(zoomScale * 100)}%
                </button>
                <button
                  type="button"
                  onClick={() => setZoomScale((z) => Math.min(1.75, Math.round((z + 0.15) * 100) / 100))}
                  className="p-1.5 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                  title="Zoom in"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setFullscreen((f) => !f)}
                className="p-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                title={fullscreen ? 'Exit Fullscreen' : 'Fullscreen Reader'}
              >
                {fullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              </button>

              <button
                type="button"
                onClick={() => setShowInspector((s) => !s)}
                className="p-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                title={showInspector ? 'Hide Masked Points Panel' : 'Show Masked Points Panel'}
              >
                {showInspector ? (
                  <PanelRightClose className="w-3.5 h-3.5" />
                ) : (
                  <PanelRightOpen className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>

          {/* Quick Page Strip */}
          <div className="px-3.5 py-2 border-b border-zinc-100 dark:border-zinc-800/80 bg-white dark:bg-[#131316] flex items-center gap-1.5 overflow-x-auto shrink-0">
            {Array.from({ length: numPages }, (_, i) => i + 1).map((p) => {
              const active = p === currentPage;
              const cnt = pageMaskCountMap[p] ?? 0;
              const hasLiveAudio = publishedAudioPages.has(p);
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => setCurrentPage(p)}
                  title={
                    hasLiveAudio
                      ? `Page ${p} · Hinglish Audio Live${cnt > 0 ? ` · ${cnt} masks` : ''}`
                      : `Page ${p}${cnt > 0 ? ` · ${cnt} masks` : ''}`
                  }
                  className={`px-2.5 py-1 rounded-md text-xs font-mono tabular-nums transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
                    active
                      ? 'bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950 font-semibold'
                      : 'bg-zinc-100/80 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  {hasLiveAudio && (
                    <span
                      aria-label="Live Hinglish audio available"
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        active ? 'bg-emerald-400 dark:bg-emerald-600' : 'bg-emerald-500'
                      }`}
                    />
                  )}
                  <span>P.{p}</span>
                  {cnt > 0 && (
                    <span
                      className={`text-[10px] ${
                        active
                          ? 'text-emerald-300 dark:text-emerald-700'
                          : 'text-emerald-600 dark:text-emerald-400'
                      }`}
                    >
                      ({cnt})
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Selected Mask Quick Editor Strip (when editing a mask) */}
          {selectedMask && (
            <div className="px-3.5 py-2 border-b border-amber-500/30 bg-amber-50/70 dark:bg-amber-950/20 flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
              <div className="flex flex-wrap items-center gap-2 min-w-0 flex-1">
                <span className="font-medium text-zinc-700 dark:text-zinc-200 shrink-0">
                  Edit Mask:
                </span>
                <input
                  type="text"
                  value={selectedMask.hint ?? ''}
                  onChange={(e) =>
                    handleUpdateMaskMeta(selectedMask, { hint: e.target.value })
                  }
                  maxLength={80}
                  placeholder="Optional recall clue (e.g. Scientist, Family)..."
                  className="px-2.5 py-1 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#131316] text-zinc-900 dark:text-zinc-100 text-xs w-52 max-w-full focus:outline-none focus:border-emerald-500"
                />
                <div className="flex items-center gap-1">
                  {ALL_COLORS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => handleUpdateMaskMeta(selectedMask, { color: c })}
                      className={`w-4 h-4 rounded-full ${COLOR_STYLES[c].swatch} cursor-pointer ${
                        selectedMask.color === c
                          ? 'ring-2 ring-offset-1 ring-zinc-900 dark:ring-white'
                          : 'opacity-65 hover:opacity-100'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => handleDeleteMask(selectedMask)}
                  className="px-2.5 py-1 rounded-md border border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300 hover:bg-rose-500/20 inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Delete</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedMaskId(null)}
                  className="p-1 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* PDF Canvas + Interactive Mask Overlay Viewport */}
          <div
            ref={stageContainerRef}
            className={`relative flex-1 bg-zinc-100/90 dark:bg-[#0D0D10] overflow-auto flex justify-center items-start p-3 sm:p-5 ${
              fullscreen ? 'min-h-0' : 'min-h-[540px]'
            }`}
          >
            {loadingPdf ? (
              <div className="py-24 flex flex-col items-center gap-3 text-zinc-500 dark:text-zinc-400">
                <Loader2 className="w-6 h-6 animate-spin text-emerald-600" />
                <p className="text-xs font-medium">Loading NCERT Biology PDF...</p>
              </div>
            ) : pdfError ? (
              <div className="py-20 text-center space-y-3 max-w-sm">
                <p className="text-sm font-semibold text-rose-600 dark:text-rose-400">
                  Could not open PDF
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">{pdfError}</p>
                <button
                  type="button"
                  onClick={() => setPdfReloadNonce((n) => n + 1)}
                  className="px-4 py-2 text-xs font-medium rounded-lg bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retry Opening PDF</span>
                </button>
              </div>
            ) : (
              <div
                ref={overlayRef}
                onPointerDown={handleDrawPointerDown}
                onPointerMove={handleDrawPointerMove}
                onPointerUp={handleDrawPointerUp}
                onPointerCancel={handleDrawPointerCancel}
                style={{
                  width: canvasDims.w > 0 ? `${canvasDims.w}px` : undefined,
                  height: canvasDims.h > 0 ? `${canvasDims.h}px` : undefined,
                  touchAction: mode === 'draw' ? 'none' : 'auto',
                }}
                className={`relative bg-white shadow-lg border border-zinc-200 dark:border-zinc-800 rounded-sm select-none shrink-0 ${
                  mode === 'draw' ? 'cursor-crosshair' : ''
                }`}
              >
                {/* Crisp PDF Page Canvas */}
                <canvas ref={canvasRef} className="block rounded-sm" />

                {/* Rendering spinner */}
                {renderingPage && (
                  <div className="absolute inset-0 bg-white/60 flex items-center justify-center z-30">
                    <Loader2 className="w-5 h-5 animate-spin text-zinc-600" />
                  </div>
                )}

                {/* LAYER 0.5: Audio-Synced Live NCERT Line Highlighter (strictly non-overlapping, sits UNDER Tap-to-Reveal masks) */}
                {!renderingPage && activeVoiceHighlightRects.length > 0 && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 z-[15] pointer-events-none"
                  >
                    {activeVoiceHighlightRail && (
                      <div
                        style={{
                          left: `${activeVoiceHighlightRail.left * 100}%`,
                          top: `${activeVoiceHighlightRail.top * 100}%`,
                          height: `${activeVoiceHighlightRail.height * 100}%`,
                        }}
                        className={`absolute w-[3px] rounded-full transition-all duration-200 ease-out ${
                          activeVoiceHighlight?.isPlaying
                            ? 'bg-amber-500'
                            : 'bg-amber-400/70'
                        }`}
                      />
                    )}
                    {activeVoiceHighlightRects.map((rect, idx) => (
                      <div
                        key={`vh-${rect.lineId}-${idx}`}
                        style={{
                          left: `${rect.x * 100}%`,
                          top: `${rect.y * 100}%`,
                          width: `${rect.w * 100}%`,
                          height: `${rect.h * 100}%`,
                        }}
                        className={`absolute rounded-[2px] mix-blend-multiply transition-opacity duration-200 ease-out ${
                          activeVoiceHighlight?.isPlaying
                            ? 'bg-amber-300/50'
                            : 'bg-amber-300/28'
                        }`}
                      />
                    ))}
                  </div>
                )}

                {/* LAYER 1: Tap-Word Interactive Targets (only when mode === 'tap-word') */}
                {mode === 'tap-word' && !renderingPage && (
                  <div className="absolute inset-0 z-10">
                    {currentPageWords.map((wd) => (
                      <button
                        key={wd.index}
                        type="button"
                        onClick={() => handleTapWord(wd)}
                        title={`Tap to mask "${wd.text}"`}
                        style={{
                          left: `${wd.x * 100}%`,
                          top: `${wd.y * 100}%`,
                          width: `${wd.w * 100}%`,
                          height: `${wd.h * 100}%`,
                        }}
                        className="absolute rounded-[3px] transition-colors cursor-pointer bg-transparent hover:bg-amber-400/35 hover:ring-1 hover:ring-amber-600/80 active:bg-amber-400/45"
                      />
                    ))}
                  </div>
                )}

                {/* LAYER 2: Interactive Tap-to-Reveal Mask Boxes */}
                {!renderingPage && (
                  <div className="absolute inset-0 z-20 pointer-events-none">
                    {activePageMasks.map((mask) => {
                      const isRevealed =
                        Boolean(revealedIds[mask.id]) || peekingId === mask.id;
                      const isSelected = selectedMaskId === mask.id;
                      const style = COLOR_STYLES[mask.color] ?? COLOR_STYLES.emerald;

                      return (
                        <button
                          key={mask.id}
                          type="button"
                          data-mask-box="true"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (mode === 'study') {
                              if (!peekMode) handleToggleMaskReveal(mask.id);
                            } else {
                              setSelectedMaskId(isSelected ? null : mask.id);
                            }
                          }}
                          onPointerDown={(e) => {
                            if (mode === 'study' && peekMode) {
                              e.stopPropagation();
                              setPeekingId(mask.id);
                            }
                          }}
                          onPointerUp={() => {
                            if (peekingId === mask.id) setPeekingId(null);
                          }}
                          onPointerCancel={() => {
                            if (peekingId === mask.id) setPeekingId(null);
                          }}
                          onPointerLeave={() => {
                            if (peekingId === mask.id) setPeekingId(null);
                          }}
                          onContextMenu={(e) => {
                            e.preventDefault();
                            setSelectedMaskId(mask.id);
                          }}
                          title={
                            mode === 'study'
                              ? isRevealed
                                ? `${mask.text || 'Revealed'} — Tap to mask again`
                                : `${mask.hint ? `Hint: ${mask.hint} · ` : ''}Tap to reveal`
                              : `Click to edit or delete mask (${mask.text || mask.hint || 'Custom'})`
                          }
                          aria-label={
                            isRevealed
                              ? `Revealed: ${mask.text || 'NCERT text'}`
                              : `Masked NCERT point${mask.hint ? `, hint: ${mask.hint}` : ''}`
                          }
                          aria-pressed={isRevealed}
                          style={{
                            left: `${mask.x * 100}%`,
                            top: `${mask.y * 100}%`,
                            width: `${mask.w * 100}%`,
                            height: `${mask.h * 100}%`,
                          }}
                          className={`group pointer-events-auto absolute rounded-[4px] border transition-[transform,opacity,background-color,border-color] duration-200 ease-out cursor-pointer flex items-center justify-center overflow-hidden ${
                            isRevealed
                              ? `${style.revealedBg} border-dashed scale-100`
                              : `${style.maskedBg} scale-[0.99]`
                          } ${
                            isSelected
                              ? 'ring-2 ring-offset-1 ring-amber-400 z-30'
                              : ''
                          }`}
                        >
                          {/* Subtle recall indicator inside masked box when tall/wide enough */}
                          {!isRevealed && mask.w > 0.055 && (
                            <span className="px-1 text-[9px] sm:text-[10px] font-medium leading-none tracking-tight truncate opacity-85 group-hover:opacity-100 pointer-events-none">
                              {mask.hint || 'Tap'}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* LAYER 3: Live Drag-to-Mask Preview Box */}
                {draftRect && (
                  <div
                    style={{
                      left: `${Math.min(draftRect.startX, draftRect.currX) * 100}%`,
                      top: `${Math.min(draftRect.startY, draftRect.currY) * 100}%`,
                      width: `${Math.abs(draftRect.currX - draftRect.startX) * 100}%`,
                      height: `${Math.abs(draftRect.currY - draftRect.startY) * 100}%`,
                    }}
                    className="absolute z-30 rounded-[4px] border-2 border-dashed border-amber-500 bg-amber-500/25 pointer-events-none"
                  />
                )}
              </div>
            )}
          </div>

          {/* Page-Wise Hinglish Voice Explanation Bar (Biology PDF Tap-to-Reveal only) */}
          {!loadingPdf && !pdfError && (
            <BiologyPageVoiceBar
              authUser={authUser}
              chapterId={selectedChapterId}
              chapterTitle={activeTitle}
              currentPage={currentPage}
              numPages={numPages}
              getPageLines={getVoicePageLines}
              onGoToPage={setCurrentPage}
              onRecordApiUsage={onRecordApiUsage}
              onActiveHighlightChange={setActiveVoiceHighlight}
              onPublishedPagesChange={setPublishedAudioPages}
            />
          )}
        </div>

        {/* RIGHT ZONE: Collapsible Masked Points & Active Recall Inspector */}
        {showInspector && (
          <aside
            className={`w-full xl:w-80 shrink-0 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] flex flex-col overflow-hidden ${
              fullscreen ? 'h-full' : 'xl:max-h-[760px]'
            }`}
          >
            <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800/90 flex items-center justify-between gap-2 shrink-0">
              <div>
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                  <ListChecks className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Page {currentPage} Masks</span>
                </h3>
                <p className="text-[11px] font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                  {activePageMasks.length} total · {pageRevealedCount} revealed
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetChapterDefaults}
                title="Reset chapter masks back to NCERT defaults"
                className="px-2 py-1 text-[11px] font-medium rounded-md text-zinc-500 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>

            {/* Page Mastery Progress Bar */}
            <div className="px-4 py-2 border-b border-zinc-100 dark:border-zinc-800/80 shrink-0">
              <div className="h-1.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                <div
                  className="h-full bg-emerald-500 transition-all duration-200"
                  style={{
                    width:
                      activePageMasks.length > 0
                        ? `${Math.round((pageRevealedCount / activePageMasks.length) * 100)}%`
                        : '0%',
                  }}
                />
              </div>
            </div>

            {/* Mask List */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {activePageMasks.length === 0 ? (
                <div className="py-10 px-3 text-center space-y-2.5">
                  <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    No masks on Page {currentPage} yet
                  </p>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    Tap <strong>AI Mask Page {currentPage}</strong> to auto-mask NEET points, or
                    switch to <strong>Tap Word</strong> / <strong>Draw Mask</strong> to mask
                    anything yourself.
                  </p>
                </div>
              ) : (
                activePageMasks.map((mask, idx) => {
                  const isRevealed = Boolean(revealedIds[mask.id]);
                  const isMastered = masteredSet.has(mask.id);
                  const style = COLOR_STYLES[mask.color] ?? COLOR_STYLES.emerald;
                  const sourceLabel =
                    mask.source === 'user'
                      ? 'My Mask'
                      : mask.source === 'ai'
                      ? 'AI'
                      : 'NCERT';

                  return (
                    <div
                      key={mask.id}
                      className={`p-2.5 rounded-lg border transition-colors ${
                        selectedMaskId === mask.id
                          ? 'border-amber-500/60 bg-amber-500/[0.06]'
                          : isMastered
                          ? 'border-emerald-500/35 bg-emerald-500/[0.04]'
                          : 'border-zinc-200/90 dark:border-zinc-800 bg-zinc-50/50 dark:bg-[#17171B]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => handleToggleMaskReveal(mask.id)}
                          className="text-left flex-1 min-w-0 cursor-pointer"
                        >
                          <div className="text-[11px] text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                            <span className="font-mono tabular-nums">#{idx + 1}</span>
                            <span aria-hidden="true">·</span>
                            <span className={style.textAccent}>{sourceLabel}</span>
                            {mask.hint && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="truncate">{mask.hint}</span>
                              </>
                            )}
                          </div>

                          <div className="mt-1 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                            <span
                              className={`inline-block origin-left transition-all duration-[220ms] ease-out ${
                                isRevealed
                                  ? 'blur-0 scale-100 opacity-100'
                                  : 'blur-[8px] scale-[0.98] opacity-65 select-none'
                              }`}
                              aria-hidden={!isRevealed}
                            >
                              {mask.text || 'Masked NCERT term'}
                            </span>
                            {!isRevealed && (
                              <span className="ml-2 text-[11px] font-normal text-zinc-400 dark:text-zinc-500">
                                Tap to reveal
                              </span>
                            )}
                          </div>

                          {isRevealed && mask.reason && (
                            <p className="mt-1 text-[11px] leading-snug text-zinc-600 dark:text-zinc-400">
                              {mask.reason}
                            </p>
                          )}
                        </button>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleToggleMastered(mask.id)}
                            title={isMastered ? 'Unmark mastered' : 'Mark mastered'}
                            className={`p-1 rounded border transition-colors cursor-pointer ${
                              isMastered
                                ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                : 'border-zinc-200 dark:border-zinc-700 text-zinc-400 hover:text-emerald-600'
                            }`}
                          >
                            <Check className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedMaskId(selectedMaskId === mask.id ? null : mask.id)
                            }
                            title="Edit mask hint or delete"
                            className="p-1 rounded border border-zinc-200 dark:border-zinc-700 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};

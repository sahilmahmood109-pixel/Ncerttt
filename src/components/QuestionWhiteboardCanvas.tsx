import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Circle,
  Copy,
  Download,
  Eraser,
  Grid3X3,
  Highlighter,
  Maximize2,
  Minimize2,
  Minus,
  PenTool,
  Plus,
  Redo2,
  Save,
  Square,
  Trash2,
  Undo2,
  X,
} from 'lucide-react';
import {
  QuestionWhiteboard,
  WhiteboardBackground,
  WhiteboardPage,
  WhiteboardStroke,
  WhiteboardTool,
} from '../types/ncert';
import {
  buildQuestionWhiteboard,
  countWhiteboardPages,
  createBlankWhiteboardPage,
  createWhiteboardPageId,
  getPreviewWhiteboardPage,
  getWhiteboardPages,
  hasWhiteboardContent,
} from '../utils/whiteboardPages';
import { useBackButtonLayer } from '../utils/backNavigation';

const PEN_COLORS: { hex: string; label: string }[] = [
  { hex: '#18181B', label: 'Ink (Black / White on Dark)' },
  { hex: '#2563EB', label: 'Royal Blue' },
  { hex: '#EF4444', label: 'Crimson Red' },
  { hex: '#10B981', label: 'Emerald Green' },
  { hex: '#F59E0B', label: 'Amber Orange' },
  { hex: '#8B5CF6', label: 'Electric Violet' },
  { hex: '#06B6D4', label: 'Cyan' },
  { hex: '#84CC16', label: 'Neon Lime' },
];

const HIGHLIGHTER_COLORS: { hex: string; label: string }[] = [
  { hex: '#FACC15', label: 'Yellow Marker' },
  { hex: '#4ADE80', label: 'Neon Green Marker' },
  { hex: '#38BDF8', label: 'Sky Blue Marker' },
  { hex: '#F472B6', label: 'Pink Marker' },
  { hex: '#FB923C', label: 'Orange Marker' },
];

const STROKE_SIZES: { id: string; size: number; dotClass: string; label: string }[] = [
  { id: 'xs', size: 2, dotClass: 'w-1.5 h-1.5', label: 'Fine' },
  { id: 'sm', size: 3.5, dotClass: 'w-2.5 h-2.5', label: 'Regular' },
  { id: 'md', size: 6, dotClass: 'w-3.5 h-3.5', label: 'Medium' },
  { id: 'lg', size: 10.5, dotClass: 'w-4.5 h-4.5', label: 'Bold' },
];

const BG_OPTIONS: { id: WhiteboardBackground; label: string }[] = [
  { id: 'plain', label: 'Plain' },
  { id: 'ruled', label: 'Ruled' },
  { id: 'grid', label: 'Grid' },
  { id: 'dots', label: 'Dots' },
  { id: 'dark', label: 'Dark' },
];

const TOOLS: { id: WhiteboardTool; label: string; icon: React.ReactNode }[] = [
  { id: 'pen', label: 'Pen', icon: <PenTool className="w-3.5 h-3.5" /> },
  { id: 'highlighter', label: 'Highlighter', icon: <Highlighter className="w-3.5 h-3.5" /> },
  { id: 'eraser', label: 'Eraser', icon: <Eraser className="w-3.5 h-3.5" /> },
  { id: 'line', label: 'Line', icon: <Minus className="w-3.5 h-3.5" /> },
  { id: 'arrow', label: 'Arrow', icon: <ArrowUpRight className="w-3.5 h-3.5" /> },
  { id: 'rect', label: 'Box', icon: <Square className="w-3.5 h-3.5" /> },
  { id: 'circle', label: 'Circle', icon: <Circle className="w-3.5 h-3.5" /> },
];

const MAX_HISTORY = 40;
const BASE_WIDTH_REF = 800;

interface PageMetaSummary {
  id: string;
  strokeCount: number;
}

function summarizePages(pages: WhiteboardPage[]): PageMetaSummary[] {
  return pages.map((p) => ({
    id: p.id,
    strokeCount: p.strokes.length,
  }));
}

function sumPageStrokes(pages: WhiteboardPage[]): number {
  let total = 0;
  for (const p of pages) {
    total += p.strokes.length;
  }
  return total;
}

function resolveStrokeColor(stroke: WhiteboardStroke, bg: WhiteboardBackground): string {
  if (bg === 'dark' && stroke.color.toLowerCase() === '#18181b') {
    return '#F4F4F5';
  }
  return stroke.color;
}

export function drawWhiteboardBackground(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  bg: WhiteboardBackground,
) {
  ctx.save();
  ctx.fillStyle = bg === 'dark' ? '#111318' : '#FFFFFF';
  ctx.fillRect(0, 0, w, h);

  if (bg === 'ruled') {
    const gap = Math.max(24, Math.round(h / 13));
    ctx.strokeStyle = 'rgba(59, 130, 246, 0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let y = gap; y < h; y += gap) {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(w, y + 0.5);
    }
    ctx.stroke();

    // Subtle classic notebook margin line
    const marginX = Math.max(36, Math.round(w * 0.08));
    ctx.strokeStyle = 'rgba(239, 68, 68, 0.22)';
    ctx.beginPath();
    ctx.moveTo(marginX + 0.5, 0);
    ctx.lineTo(marginX + 0.5, h);
    ctx.stroke();
  } else if (bg === 'grid') {
    const step = Math.max(20, Math.round(Math.min(w, h) / 16));
    ctx.strokeStyle = 'rgba(100, 116, 139, 0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = step; x < w; x += step) {
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, h);
    }
    for (let y = step; y < h; y += step) {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(w, y + 0.5);
    }
    ctx.stroke();
  } else if (bg === 'dots') {
    const step = Math.max(20, Math.round(Math.min(w, h) / 15));
    ctx.fillStyle = 'rgba(100, 116, 139, 0.32)';
    for (let x = step; x < w; x += step) {
      for (let y = step; y < h; y += step) {
        ctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
      }
    }
  } else if (bg === 'dark') {
    // Subtle dark-board dot matrix for crisp alignment
    const step = Math.max(24, Math.round(Math.min(w, h) / 14));
    ctx.fillStyle = 'rgba(148, 163, 184, 0.12)';
    for (let x = step; x < w; x += step) {
      for (let y = step; y < h; y += step) {
        ctx.fillRect(x - 0.6, y - 0.6, 1.2, 1.2);
      }
    }
  }
  ctx.restore();
}

export function renderStrokeOnCtx(
  ctx: CanvasRenderingContext2D,
  stroke: WhiteboardStroke,
  w: number,
  h: number,
  bg: WhiteboardBackground,
) {
  const pts = stroke.pts;
  if (pts.length < 2) return;

  const scale = Math.max(0.55, w / BASE_WIDTH_REF);
  const lineWidth =
    stroke.tool === 'highlighter'
      ? stroke.size * 3.4 * scale
      : stroke.tool === 'eraser'
      ? stroke.size * 4.2 * scale
      : stroke.size * scale;

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = lineWidth;

  if (stroke.tool === 'eraser') {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.strokeStyle = 'rgba(0,0,0,1)';
    ctx.fillStyle = 'rgba(0,0,0,1)';
  } else {
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha =
      stroke.opacity !== undefined
        ? stroke.opacity
        : stroke.tool === 'highlighter'
        ? 0.34
        : 1;
    const resolvedColor = resolveStrokeColor(stroke, bg);
    ctx.strokeStyle = resolvedColor;
    ctx.fillStyle = resolvedColor;
  }

  const toX = (nx: number) => (nx / 1000) * w;
  const toY = (ny: number) => (ny / 1000) * h;

  if (
    stroke.tool === 'line' ||
    stroke.tool === 'arrow' ||
    stroke.tool === 'rect' ||
    stroke.tool === 'circle'
  ) {
    const x0 = toX(pts[0]);
    const y0 = toY(pts[1]);
    const x1 = toX(pts[pts.length - 2]);
    const y1 = toY(pts[pts.length - 1]);

    ctx.beginPath();
    if (stroke.tool === 'line') {
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    } else if (stroke.tool === 'arrow') {
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();

      const dx = x1 - x0;
      const dy = y1 - y0;
      const len = Math.hypot(dx, dy);
      if (len > 4) {
        const angle = Math.atan2(dy, dx);
        const headLen = Math.max(10, Math.min(24, lineWidth * 3.8));
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(
          x1 - headLen * Math.cos(angle - Math.PI / 6.5),
          y1 - headLen * Math.sin(angle - Math.PI / 6.5),
        );
        ctx.moveTo(x1, y1);
        ctx.lineTo(
          x1 - headLen * Math.cos(angle + Math.PI / 6.5),
          y1 - headLen * Math.sin(angle + Math.PI / 6.5),
        );
        ctx.stroke();
      }
    } else if (stroke.tool === 'rect') {
      ctx.strokeRect(
        Math.min(x0, x1),
        Math.min(y0, y1),
        Math.abs(x1 - x0),
        Math.abs(y1 - y0),
      );
    } else if (stroke.tool === 'circle') {
      const cx = (x0 + x1) / 2;
      const cy = (y0 + y1) / 2;
      const rx = Math.abs(x1 - x0) / 2;
      const ry = Math.abs(y1 - y0) / 2;
      if (rx > 0.5 || ry > 0.5) {
        ctx.ellipse(cx, cy, Math.max(0.5, rx), Math.max(0.5, ry), 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.restore();
    return;
  }

  // Freehand Pen / Highlighter / Eraser with smooth quadratic Bezier midpoints
  if (pts.length === 2) {
    const x = toX(pts[0]);
    const y = toY(pts[1]);
    ctx.beginPath();
    ctx.arc(x, y, Math.max(0.75, lineWidth / 2), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }

  ctx.beginPath();
  let prevX = toX(pts[0]);
  let prevY = toY(pts[1]);
  ctx.moveTo(prevX, prevY);

  if (pts.length === 4) {
    ctx.lineTo(toX(pts[2]), toY(pts[3]));
  } else {
    for (let i = 2; i < pts.length - 2; i += 2) {
      const currX = toX(pts[i]);
      const currY = toY(pts[i + 1]);
      const nextX = toX(pts[i + 2]);
      const nextY = toY(pts[i + 3]);
      const midX = (currX + nextX) / 2;
      const midY = (currY + nextY) / 2;
      ctx.quadraticCurveTo(currX, currY, midX, midY);
      prevX = currX;
      prevY = currY;
    }
    const lastX = toX(pts[pts.length - 2]);
    const lastY = toY(pts[pts.length - 1]);
    ctx.quadraticCurveTo(prevX, prevY, lastX, lastY);
  }

  ctx.stroke();
  ctx.restore();
}

export interface WhiteboardPreviewProps {
  whiteboard: QuestionWhiteboard;
  className?: string;
  height?: number;
}

/**
 * Lightweight, zero-overhead read-only thumbnail preview of a saved QuestionWhiteboard
 * (shows the first non-empty page and indicates total page count when multi-page).
 */
export const WhiteboardPreview: React.FC<WhiteboardPreviewProps> = React.memo(
  ({ whiteboard, className = '', height = 160 }) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const pageCount = countWhiteboardPages(whiteboard);

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const previewPage = getPreviewWhiteboardPage(whiteboard);
      const previewBg = previewPage?.bg ?? whiteboard.bg ?? 'plain';
      const previewStrokes = previewPage?.strokes ?? whiteboard.strokes ?? [];

      const rect = canvas.getBoundingClientRect();
      const cssW = Math.max(240, Math.round(rect.width || 480));
      const cssH = Math.max(100, Math.round(rect.height || height));
      const dpr = Math.min(2, window.devicePixelRatio || 1);

      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const ink = document.createElement('canvas');
      ink.width = canvas.width;
      ink.height = canvas.height;
      const inkCtx = ink.getContext('2d');

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawWhiteboardBackground(ctx, cssW, cssH, previewBg);

      if (inkCtx) {
        inkCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        for (const stroke of previewStrokes) {
          renderStrokeOnCtx(inkCtx, stroke, cssW, cssH, previewBg);
        }
        ctx.drawImage(ink, 0, 0, cssW, cssH);
      }
    }, [whiteboard, height]);

    return (
      <div className="relative w-full">
        <canvas
          ref={canvasRef}
          style={{ height }}
          className={`w-full block rounded-lg border border-zinc-200 dark:border-zinc-700/80 ${className}`}
        />
        {pageCount > 1 && (
          <span className="pointer-events-none absolute bottom-2 right-2 px-2 py-0.5 rounded bg-zinc-900/80 text-zinc-100 text-[11px] font-mono tabular-nums">
            {pageCount} pages
          </span>
        )}
      </div>
    );
  },
);

WhiteboardPreview.displayName = 'WhiteboardPreview';

export interface QuestionWhiteboardCanvasProps {
  questionId: string;
  initialWhiteboard?: QuestionWhiteboard | null;
  questionSummary?: string;
  onSave: (questionId: string, whiteboard: QuestionWhiteboard | null) => void;
  defaultFullscreen?: boolean;
  onCloseFullscreen?: () => void;
}

export const QuestionWhiteboardCanvas: React.FC<QuestionWhiteboardCanvasProps> = ({
  questionId,
  initialWhiteboard,
  questionSummary,
  onSave,
  defaultFullscreen = false,
  onCloseFullscreen,
}) => {
  const initialPagesRef = useRef<WhiteboardPage[]>(
    getWhiteboardPages(initialWhiteboard, 'grid'),
  );
  const initialPageIdx = Math.max(
    0,
    Math.min(
      initialPagesRef.current.length - 1,
      initialWhiteboard?.activePageIndex ?? 0,
    ),
  );

  const [tool, setTool] = useState<WhiteboardTool>('pen');
  const [penColor, setPenColor] = useState<string>('#18181B');
  const [highlighterColor, setHighlighterColor] = useState<string>('#FACC15');
  const [strokeSize, setStrokeSize] = useState<number>(3.5);
  const [activePageIndex, setActivePageIndex] = useState<number>(initialPageIdx);
  const [pagesMeta, setPagesMeta] = useState<PageMetaSummary[]>(() =>
    summarizePages(initialPagesRef.current),
  );
  const [bg, setBg] = useState<WhiteboardBackground>(
    initialPagesRef.current[initialPageIdx]?.bg ?? 'grid',
  );
  const [isFullscreen, setIsFullscreen] = useState<boolean>(defaultFullscreen);
  const [canUndo, setCanUndo] = useState<boolean>(false);
  const [canRedo, setCanRedo] = useState<boolean>(false);
  const [strokeCount, setStrokeCount] = useState<number>(
    initialPagesRef.current[initialPageIdx]?.strokes.length ?? 0,
  );
  const [totalStrokeCount, setTotalStrokeCount] = useState<number>(() =>
    sumPageStrokes(initialPagesRef.current),
  );
  const [confirmDeletePage, setConfirmDeletePage] = useState<boolean>(false);
  const [saveBadge, setSaveBadge] = useState<'idle' | 'saved' | 'dirty'>(() =>
    hasWhiteboardContent(initialWhiteboard) ? 'saved' : 'idle',
  );

  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const inkCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const pageTabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const pagesRef = useRef<WhiteboardPage[]>(initialPagesRef.current);
  const activePageIndexRef = useRef<number>(initialPageIdx);
  const undoStacksRef = useRef<Record<string, WhiteboardStroke[][]>>({});
  const redoStacksRef = useRef<Record<string, WhiteboardStroke[][]>>({});
  const bgRef = useRef<WhiteboardBackground>(bg);
  bgRef.current = bg;

  const toolRef = useRef<WhiteboardTool>(tool);
  toolRef.current = tool;
  const activeColorRef = useRef<string>(
    tool === 'highlighter' ? highlighterColor : penColor,
  );
  activeColorRef.current = tool === 'highlighter' ? highlighterColor : penColor;
  const strokeSizeRef = useRef<number>(strokeSize);
  strokeSizeRef.current = strokeSize;

  const activePointerIdRef = useRef<number | null>(null);
  const activeStrokeRef = useRef<WhiteboardStroke | null>(null);
  const lastCssPtRef = useRef<{ x: number; y: number } | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const canvasSizeRef = useRef<{ w: number; h: number; dpr: number }>({
    w: 720,
    h: 360,
    dpr: 1,
  });
  const autoSaveTimerRef = useRef<number | null>(null);
  const dirtyRef = useRef<boolean>(false);
  const onSaveRef = useRef(onSave);
  onSaveRef.current = onSave;
  const questionIdRef = useRef(questionId);

  const getActivePage = useCallback((): WhiteboardPage => {
    const pages = pagesRef.current;
    const idx = Math.max(0, Math.min(pages.length - 1, activePageIndexRef.current));
    return pages[idx];
  }, []);

  const syncPageStateFromRefs = useCallback(() => {
    const pages = pagesRef.current;
    const idx = Math.max(0, Math.min(pages.length - 1, activePageIndexRef.current));
    activePageIndexRef.current = idx;
    const current = pages[idx];
    bgRef.current = current.bg;
    setActivePageIndex(idx);
    setBg(current.bg);
    setPagesMeta(summarizePages(pages));
    setStrokeCount(current.strokes.length);
    setTotalStrokeCount(sumPageStrokes(pages));
    setCanUndo((undoStacksRef.current[current.id]?.length ?? 0) > 0);
    setCanRedo((redoStacksRef.current[current.id]?.length ?? 0) > 0);
  }, []);

  const ensureInkCanvas = useCallback((physW: number, physH: number) => {
    if (!inkCanvasRef.current) {
      inkCanvasRef.current = document.createElement('canvas');
    }
    if (inkCanvasRef.current.width !== physW || inkCanvasRef.current.height !== physH) {
      inkCanvasRef.current.width = physW;
      inkCanvasRef.current.height = physH;
    }
    return inkCanvasRef.current;
  }, []);

  const compositeVisible = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;
    const { w, h, dpr } = canvasSizeRef.current;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawWhiteboardBackground(ctx, w, h, bgRef.current);
    if (inkCanvasRef.current) {
      ctx.drawImage(inkCanvasRef.current, 0, 0, w, h);
    }
    const active = activeStrokeRef.current;
    if (
      active &&
      (active.tool === 'line' ||
        active.tool === 'arrow' ||
        active.tool === 'rect' ||
        active.tool === 'circle')
    ) {
      renderStrokeOnCtx(ctx, active, w, h, bgRef.current);
    }
  }, []);

  const scheduleComposite = useCallback(() => {
    if (rafIdRef.current !== null) return;
    rafIdRef.current = window.requestAnimationFrame(() => {
      rafIdRef.current = null;
      compositeVisible();
    });
  }, [compositeVisible]);

  const rebuildInkAndComposite = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { w, h, dpr } = canvasSizeRef.current;
    const ink = ensureInkCanvas(canvas.width, canvas.height);
    const inkCtx = ink.getContext('2d');
    const current = getActivePage();
    if (inkCtx) {
      inkCtx.setTransform(1, 0, 0, 1, 0, 0);
      inkCtx.clearRect(0, 0, ink.width, ink.height);
      inkCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (const stroke of current.strokes) {
        renderStrokeOnCtx(inkCtx, stroke, w, h, current.bg);
      }
    }
    compositeVisible();
  }, [compositeVisible, ensureInkCanvas, getActivePage]);

  const resizeCanvasToContainer = useCallback(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const rect = container.getBoundingClientRect();
    const cssW = Math.max(260, Math.round(rect.width));
    const cssH = Math.max(220, Math.round(rect.height));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const physW = Math.round(cssW * dpr);
    const physH = Math.round(cssH * dpr);

    if (
      canvasSizeRef.current.w === cssW &&
      canvasSizeRef.current.h === cssH &&
      canvasSizeRef.current.dpr === dpr &&
      canvas.width === physW &&
      canvas.height === physH
    ) {
      return;
    }

    canvasSizeRef.current = { w: cssW, h: cssH, dpr };
    canvas.width = physW;
    canvas.height = physH;
    ensureInkCanvas(physW, physH);
    rebuildInkAndComposite();
  }, [ensureInkCanvas, rebuildInkAndComposite]);

  const persistNow = useCallback((showSavedBadge = true) => {
    if (autoSaveTimerRef.current !== null) {
      window.clearTimeout(autoSaveTimerRef.current);
      autoSaveTimerRef.current = null;
    }
    dirtyRef.current = false;
    const payload = buildQuestionWhiteboard(
      pagesRef.current,
      activePageIndexRef.current,
    );
    if (!payload) {
      onSaveRef.current(questionIdRef.current, null);
      setSaveBadge('idle');
    } else {
      onSaveRef.current(questionIdRef.current, payload);
      if (showSavedBadge) setSaveBadge('saved');
    }
  }, []);

  const scheduleAutoSave = useCallback(() => {
    dirtyRef.current = true;
    setSaveBadge('dirty');
    if (autoSaveTimerRef.current !== null) {
      window.clearTimeout(autoSaveTimerRef.current);
    }
    autoSaveTimerRef.current = window.setTimeout(() => {
      autoSaveTimerRef.current = null;
      persistNow(true);
    }, 850);
  }, [persistNow]);

  // Reset board cleanly when navigating to a different question
  useEffect(() => {
    if (questionIdRef.current !== questionId && dirtyRef.current) {
      // Flush pending strokes under the PREVIOUS questionId before switching!
      persistNow(false);
    }
    questionIdRef.current = questionId;
    const nextPages = getWhiteboardPages(initialWhiteboard, 'grid');
    const nextIdx = Math.max(
      0,
      Math.min(nextPages.length - 1, initialWhiteboard?.activePageIndex ?? 0),
    );
    pagesRef.current = nextPages;
    activePageIndexRef.current = nextIdx;
    undoStacksRef.current = {};
    redoStacksRef.current = {};
    activeStrokeRef.current = null;
    activePointerIdRef.current = null;
    dirtyRef.current = false;
    setConfirmDeletePage(false);
    syncPageStateFromRefs();
    setSaveBadge(hasWhiteboardContent(initialWhiteboard) ? 'saved' : 'idle');
    rebuildInkAndComposite();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionId]);

  // Hydrate asynchronously if cloud sync loads a saved whiteboard while board is still untouched/blank
  useEffect(() => {
    if (dirtyRef.current) return;
    if (sumPageStrokes(pagesRef.current) > 0) return;
    if (!hasWhiteboardContent(initialWhiteboard)) return;
    const hydratedPages = getWhiteboardPages(initialWhiteboard, 'grid');
    const hydratedIdx = Math.max(
      0,
      Math.min(hydratedPages.length - 1, initialWhiteboard?.activePageIndex ?? 0),
    );
    pagesRef.current = hydratedPages;
    activePageIndexRef.current = hydratedIdx;
    undoStacksRef.current = {};
    redoStacksRef.current = {};
    setConfirmDeletePage(false);
    syncPageStateFromRefs();
    setSaveBadge('saved');
    rebuildInkAndComposite();
  }, [initialWhiteboard, rebuildInkAndComposite, syncPageStateFromRefs]);

  // Keep active page tab visible in scrollable page bar when many pages exist
  useEffect(() => {
    const activePage = pagesMeta[activePageIndex];
    if (!activePage) return;
    const btn = pageTabRefs.current[activePage.id];
    if (btn && typeof btn.scrollIntoView === 'function') {
      btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [activePageIndex, pagesMeta]);

  // Flush unsaved changes & cleanup RAF on unmount
  useEffect(() => {
    return () => {
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
      if (autoSaveTimerRef.current !== null) {
        window.clearTimeout(autoSaveTimerRef.current);
      }
      if (dirtyRef.current) {
        const payload = buildQuestionWhiteboard(
          pagesRef.current,
          activePageIndexRef.current,
        );
        onSaveRef.current(questionIdRef.current, payload);
      }
    };
  }, []);

  // Re-render when background changes
  useEffect(() => {
    rebuildInkAndComposite();
  }, [bg, rebuildInkAndComposite]);

  // ResizeObserver for crisp DPR sizing across mobile rotation, sidebar collapse, & fullscreen toggle
  useEffect(() => {
    resizeCanvasToContainer();
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => {
      resizeCanvasToContainer();
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [resizeCanvasToContainer, isFullscreen]);

  // Lock body scroll in fullscreen mode
  useEffect(() => {
    if (!isFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isFullscreen]);

  useBackButtonLayer(isFullscreen, () => {
    persistNow(true);
    setIsFullscreen(false);
    onCloseFullscreen?.();
  });

  const switchToPage = useCallback(
    (nextIndex: number) => {
      const pages = pagesRef.current;
      const clamped = Math.max(0, Math.min(pages.length - 1, nextIndex));
      if (clamped === activePageIndexRef.current) return;
      activePointerIdRef.current = null;
      activeStrokeRef.current = null;
      lastCssPtRef.current = null;
      activePageIndexRef.current = clamped;
      setConfirmDeletePage(false);
      syncPageStateFromRefs();
      rebuildInkAndComposite();
      if (sumPageStrokes(pages) > 0) {
        scheduleAutoSave();
      }
    },
    [rebuildInkAndComposite, scheduleAutoSave, syncPageStateFromRefs],
  );

  const handleAddPage = useCallback(() => {
    const newPage = createBlankWhiteboardPage(bgRef.current);
    const nextPages = [...pagesRef.current, newPage];
    pagesRef.current = nextPages;
    activePointerIdRef.current = null;
    activeStrokeRef.current = null;
    lastCssPtRef.current = null;
    activePageIndexRef.current = nextPages.length - 1;
    setConfirmDeletePage(false);
    syncPageStateFromRefs();
    rebuildInkAndComposite();
    if (sumPageStrokes(nextPages) > 0) {
      scheduleAutoSave();
    }
  }, [rebuildInkAndComposite, scheduleAutoSave, syncPageStateFromRefs]);

  const handleDuplicatePage = useCallback(() => {
    const current = getActivePage();
    const insertAt = activePageIndexRef.current + 1;
    const duplicated: WhiteboardPage = {
      id: createWhiteboardPageId(),
      bg: current.bg,
      strokes: current.strokes.map((s) => ({ ...s, pts: [...s.pts] })),
    };
    const nextPages = [...pagesRef.current];
    nextPages.splice(insertAt, 0, duplicated);
    pagesRef.current = nextPages;
    activePointerIdRef.current = null;
    activeStrokeRef.current = null;
    lastCssPtRef.current = null;
    activePageIndexRef.current = insertAt;
    setConfirmDeletePage(false);
    syncPageStateFromRefs();
    rebuildInkAndComposite();
    if (sumPageStrokes(nextPages) > 0) {
      scheduleAutoSave();
    }
  }, [getActivePage, rebuildInkAndComposite, scheduleAutoSave, syncPageStateFromRefs]);

  const handleDeleteCurrentPage = useCallback(
    (force = false) => {
      const pages = pagesRef.current;
      if (pages.length <= 1) return;
      const idx = activePageIndexRef.current;
      const target = pages[idx];
      if (!force && target.strokes.length > 0 && !confirmDeletePage) {
        setConfirmDeletePage(true);
        return;
      }

      const nextPages = pages.filter((_, i) => i !== idx);
      delete undoStacksRef.current[target.id];
      delete redoStacksRef.current[target.id];
      pagesRef.current = nextPages;
      activePointerIdRef.current = null;
      activeStrokeRef.current = null;
      lastCssPtRef.current = null;
      activePageIndexRef.current = Math.max(0, Math.min(idx, nextPages.length - 1));
      setConfirmDeletePage(false);
      syncPageStateFromRefs();
      rebuildInkAndComposite();
      scheduleAutoSave();
    },
    [confirmDeletePage, rebuildInkAndComposite, scheduleAutoSave, syncPageStateFromRefs],
  );

  const pushUndoSnapshot = useCallback(() => {
    const current = getActivePage();
    const stack = undoStacksRef.current[current.id] ?? [];
    stack.push(current.strokes.map((s) => ({ ...s, pts: [...s.pts] })));
    if (stack.length > MAX_HISTORY) {
      stack.shift();
    }
    undoStacksRef.current[current.id] = stack;
    redoStacksRef.current[current.id] = [];
    setCanUndo(true);
    setCanRedo(false);
  }, [getActivePage]);

  const handleUndo = useCallback(() => {
    const current = getActivePage();
    const undoStack = undoStacksRef.current[current.id];
    if (!undoStack || undoStack.length === 0) return;
    const redoStack = redoStacksRef.current[current.id] ?? [];
    redoStack.push(current.strokes.map((s) => ({ ...s, pts: [...s.pts] })));
    redoStacksRef.current[current.id] = redoStack;

    const prev = undoStack.pop() ?? [];
    current.strokes = prev;
    syncPageStateFromRefs();
    rebuildInkAndComposite();
    scheduleAutoSave();
  }, [getActivePage, rebuildInkAndComposite, scheduleAutoSave, syncPageStateFromRefs]);

  const handleRedo = useCallback(() => {
    const current = getActivePage();
    const redoStack = redoStacksRef.current[current.id];
    if (!redoStack || redoStack.length === 0) return;
    const undoStack = undoStacksRef.current[current.id] ?? [];
    undoStack.push(current.strokes.map((s) => ({ ...s, pts: [...s.pts] })));
    undoStacksRef.current[current.id] = undoStack;

    const next = redoStack.pop() ?? [];
    current.strokes = next;
    syncPageStateFromRefs();
    rebuildInkAndComposite();
    scheduleAutoSave();
  }, [getActivePage, rebuildInkAndComposite, scheduleAutoSave, syncPageStateFromRefs]);

  const handleClearBoard = useCallback(() => {
    const current = getActivePage();
    if (current.strokes.length === 0) return;
    pushUndoSnapshot();
    current.strokes = [];
    setConfirmDeletePage(false);
    syncPageStateFromRefs();
    rebuildInkAndComposite();
    scheduleAutoSave();
  }, [getActivePage, pushUndoSnapshot, rebuildInkAndComposite, scheduleAutoSave, syncPageStateFromRefs]);

  const handleBackgroundChange = useCallback(
    (nextBg: WhiteboardBackground) => {
      const current = getActivePage();
      current.bg = nextBg;
      setBg(nextBg);
      bgRef.current = nextBg;
      if (sumPageStrokes(pagesRef.current) > 0) {
        scheduleAutoSave();
      }
    },
    [getActivePage, scheduleAutoSave],
  );

  // Keyboard shortcuts for Undo / Redo / Page navigation / Escape fullscreen
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        if (e.shiftKey) {
          e.preventDefault();
          handleRedo();
        } else {
          e.preventDefault();
          handleUndo();
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        handleRedo();
      } else if (e.key === 'PageUp' || (e.altKey && e.key === 'ArrowLeft')) {
        if (activePageIndexRef.current > 0) {
          e.preventDefault();
          switchToPage(activePageIndexRef.current - 1);
        }
      } else if (e.key === 'PageDown' || (e.altKey && e.key === 'ArrowRight')) {
        if (activePageIndexRef.current < pagesRef.current.length - 1) {
          e.preventDefault();
          switchToPage(activePageIndexRef.current + 1);
        }
      } else if (e.key === 'Escape' && isFullscreen) {
        e.preventDefault();
        persistNow(true);
        setIsFullscreen(false);
        onCloseFullscreen?.();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleUndo, handleRedo, isFullscreen, onCloseFullscreen, persistNow, switchToPage]);

  // Direct zero-lag pointer drawing handlers
  const getLocalCoords = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height, clientY - rect.top));
    const nx = Math.round((x / Math.max(1, rect.width)) * 1000);
    const ny = Math.round((y / Math.max(1, rect.height)) * 1000);
    return { x, y, nx, ny };
  };

  const drawIncrementalFreehandSegment = (
    stroke: WhiteboardStroke,
    xPrev: number,
    yPrev: number,
    xCurr: number,
    yCurr: number,
  ) => {
    const ink = inkCanvasRef.current;
    if (!ink) return;
    const inkCtx = ink.getContext('2d');
    if (!inkCtx) return;
    const { w, dpr } = canvasSizeRef.current;
    const scale = Math.max(0.55, w / BASE_WIDTH_REF);
    const lineWidth =
      stroke.tool === 'highlighter'
        ? stroke.size * 3.4 * scale
        : stroke.tool === 'eraser'
        ? stroke.size * 4.2 * scale
        : stroke.size * scale;

    inkCtx.save();
    inkCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    inkCtx.lineCap = 'round';
    inkCtx.lineJoin = 'round';
    inkCtx.lineWidth = lineWidth;

    if (stroke.tool === 'eraser') {
      inkCtx.globalCompositeOperation = 'destination-out';
      inkCtx.strokeStyle = 'rgba(0,0,0,1)';
    } else {
      inkCtx.globalCompositeOperation = 'source-over';
      // For highlighter, rebuild full stroke cleanly on commit so overlapping segments never darken unevenly
      inkCtx.globalAlpha = stroke.tool === 'highlighter' ? 0.22 : 1;
      inkCtx.strokeStyle = resolveStrokeColor(stroke, bgRef.current);
    }

    inkCtx.beginPath();
    inkCtx.moveTo(xPrev, yPrev);
    inkCtx.lineTo(xCurr, yCurr);
    inkCtx.stroke();
    inkCtx.restore();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if (activePointerIdRef.current !== null) return; // Ignore secondary palm/finger touches

    const pt = getLocalCoords(e.clientX, e.clientY);
    if (!pt) return;

    if (confirmDeletePage) {
      setConfirmDeletePage(false);
    }

    e.currentTarget.setPointerCapture(e.pointerId);
    activePointerIdRef.current = e.pointerId;
    lastCssPtRef.current = { x: pt.x, y: pt.y };

    const currentTool = toolRef.current;
    const pressureBoost =
      e.pointerType === 'pen' && e.pressure > 0.05
        ? Math.max(0.75, Math.min(1.35, 0.7 + e.pressure * 0.65))
        : 1;
    const size = Math.round(strokeSizeRef.current * pressureBoost * 10) / 10;

    const newStroke: WhiteboardStroke = {
      tool: currentTool,
      color: activeColorRef.current,
      size,
      opacity: currentTool === 'highlighter' ? 0.34 : undefined,
      pts: [pt.nx, pt.ny],
    };
    activeStrokeRef.current = newStroke;

    if (
      currentTool === 'pen' ||
      currentTool === 'highlighter' ||
      currentTool === 'eraser'
    ) {
      drawIncrementalFreehandSegment(newStroke, pt.x, pt.y, pt.x + 0.01, pt.y + 0.01);
      scheduleComposite();
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (activePointerIdRef.current !== e.pointerId) return;
    const stroke = activeStrokeRef.current;
    if (!stroke) return;

    const nativeEvent = e.nativeEvent as PointerEvent;
    const events =
      typeof nativeEvent.getCoalescedEvents === 'function'
        ? nativeEvent.getCoalescedEvents()
        : [nativeEvent];
    const sourceEvents = events.length > 0 ? events : [nativeEvent];

    const isShape =
      stroke.tool === 'line' ||
      stroke.tool === 'arrow' ||
      stroke.tool === 'rect' ||
      stroke.tool === 'circle';

    if (isShape) {
      const lastEv = sourceEvents[sourceEvents.length - 1];
      const pt = getLocalCoords(lastEv.clientX, lastEv.clientY);
      if (!pt) return;
      stroke.pts = [stroke.pts[0], stroke.pts[1], pt.nx, pt.ny];
      scheduleComposite();
      return;
    }

    let drewAny = false;
    for (const ev of sourceEvents) {
      const pt = getLocalCoords(ev.clientX, ev.clientY);
      if (!pt) continue;
      const last = lastCssPtRef.current;
      if (last) {
        const dist = Math.hypot(pt.x - last.x, pt.y - last.y);
        if (dist < 1.6) continue;
        drawIncrementalFreehandSegment(stroke, last.x, last.y, pt.x, pt.y);
      }
      stroke.pts.push(pt.nx, pt.ny);
      lastCssPtRef.current = { x: pt.x, y: pt.y };
      drewAny = true;
    }

    if (drewAny) {
      scheduleComposite();
    }
  };

  const finishStroke = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (activePointerIdRef.current !== e.pointerId) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    }
    activePointerIdRef.current = null;
    lastCssPtRef.current = null;

    const stroke = activeStrokeRef.current;
    activeStrokeRef.current = null;
    if (!stroke || stroke.pts.length < 2) return;

    const current = getActivePage();
    pushUndoSnapshot();
    current.strokes = [...current.strokes, stroke];
    syncPageStateFromRefs();

    // Cleanly re-bake Bezier smoothing & highlighter alpha onto the ink layer on commit
    if (stroke.tool === 'highlighter' || stroke.pts.length > 4) {
      rebuildInkAndComposite();
    } else {
      const ink = inkCanvasRef.current;
      if (ink) {
        const inkCtx = ink.getContext('2d');
        if (inkCtx) {
          const { w, h, dpr } = canvasSizeRef.current;
          inkCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
          renderStrokeOnCtx(inkCtx, stroke, w, h, current.bg);
        }
      }
      compositeVisible();
    }

    scheduleAutoSave();
  };

  const handleDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    compositeVisible();
    try {
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      const pageSuffix = pagesMeta.length > 1 ? `-page-${activePageIndex + 1}` : '';
      link.download = `whiteboard-${questionId}${pageSuffix}.png`;
      link.href = url;
      link.click();
    } catch {
      // Ignore download errors
    }
  };

  const palette = tool === 'highlighter' ? HIGHLIGHTER_COLORS : PEN_COLORS;
  const activeColor = tool === 'highlighter' ? highlighterColor : penColor;
  const totalPages = pagesMeta.length;

  const boardContent = (
    <div
      className={
        isFullscreen
          ? 'fixed inset-0 z-50 bg-zinc-950/90 backdrop-blur-sm flex flex-col p-2 sm:p-4 pt-[calc(0.5rem+env(safe-area-inset-top,0px))] pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))] sm:pt-[calc(1rem+env(safe-area-inset-top,0px))] sm:pb-[calc(1rem+env(safe-area-inset-bottom,0px))]'
          : 'rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] overflow-hidden flex flex-col'
      }
    >
      <div
        className={
          isFullscreen
            ? 'flex-1 min-h-0 max-w-6xl w-full mx-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] shadow-2xl overflow-hidden flex flex-col'
            : 'flex flex-col'
        }
      >
        {/* Fullscreen Question Reference Strip */}
        {isFullscreen && (
          <div className="px-3.5 py-2 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181D] flex items-center justify-between gap-3 shrink-0">
            <div className="min-w-0 flex items-center gap-2.5">
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 whitespace-nowrap shrink-0">
                Whiteboard
              </span>
              <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
                ·
              </span>
              <span className="text-xs font-mono tabular-nums text-zinc-600 dark:text-zinc-300 whitespace-nowrap shrink-0">
                Page {activePageIndex + 1} / {totalPages}
              </span>
              {questionSummary && (
                <>
                  <span className="text-zinc-300 dark:text-zinc-700 hidden sm:inline" aria-hidden="true">
                    ·
                  </span>
                  <p className="text-xs text-zinc-700 dark:text-zinc-300 truncate hidden sm:block">
                    {questionSummary}
                  </p>
                </>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                persistNow(true);
                setIsFullscreen(false);
                onCloseFullscreen?.();
              }}
              className="px-2.5 py-1.5 rounded-lg bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950 text-xs font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Save &amp; Close</span>
            </button>
          </div>
        )}

        {/* Primary Toolbar — Tools + History + Save/Fullscreen */}
        <div className="px-2.5 py-2 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/90 dark:bg-[#17171C] flex flex-wrap items-center justify-between gap-2 shrink-0">
          {/* Drawing Tools */}
          <div className="flex flex-wrap items-center gap-1">
            {TOOLS.map((t) => {
              const active = tool === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTool(t.id)}
                  title={t.label}
                  className={`px-2 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950 shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800'
                  }`}
                >
                  {t.icon}
                  <span className="hidden md:inline">{t.label}</span>
                </button>
              );
            })}
          </div>

          {/* History, Clear Page, Export, Fullscreen & Save */}
          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              onClick={handleUndo}
              disabled={!canUndo}
              title="Undo (Ctrl+Z)"
              className="p-1.5 rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <Undo2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleRedo}
              disabled={!canRedo}
              title="Redo (Ctrl+Y)"
              className="p-1.5 rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <Redo2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleClearBoard}
              disabled={strokeCount === 0}
              title="Clear Current Page (Undoable)"
              className="p-1.5 rounded-lg text-zinc-600 dark:text-zinc-300 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-500/10 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleDownloadPng}
              disabled={strokeCount === 0}
              title={`Download Page ${activePageIndex + 1} PNG`}
              className="p-1.5 rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
            </button>

            <div className="w-px h-4 bg-zinc-200 dark:bg-zinc-700 mx-0.5" aria-hidden="true" />

            <button
              type="button"
              onClick={() => persistNow(true)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                saveBadge === 'saved'
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/35'
                  : saveBadge === 'dirty'
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
              }`}
            >
              {saveBadge === 'saved' ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Saved</span>
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" />
                  <span>Save</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                if (isFullscreen) {
                  persistNow(true);
                  setIsFullscreen(false);
                  onCloseFullscreen?.();
                } else {
                  setIsFullscreen(true);
                }
              }}
              title={isFullscreen ? 'Exit Fullscreen' : 'Expand Fullscreen'}
              className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              {isFullscreen ? (
                <Minimize2 className="w-3.5 h-3.5" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" />
              )}
            </button>

            {isFullscreen && onCloseFullscreen && (
              <button
                type="button"
                onClick={() => {
                  persistNow(true);
                  setIsFullscreen(false);
                  onCloseFullscreen();
                }}
                aria-label="Close whiteboard"
                className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Secondary Toolbar — Colors + Stroke Size + Paper Style */}
        <div className="px-2.5 py-1.5 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#141418] flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Color Swatches */}
            {tool !== 'eraser' && (
              <div className="flex items-center gap-1.5" role="group" aria-label="Ink colors">
                {palette.map((c) => {
                  const selected = activeColor.toLowerCase() === c.hex.toLowerCase();
                  const swatchBg =
                    bg === 'dark' && c.hex === '#18181B' ? '#F4F4F5' : c.hex;
                  return (
                    <button
                      key={c.hex}
                      type="button"
                      title={c.label}
                      aria-label={c.label}
                      onClick={() =>
                        tool === 'highlighter'
                          ? setHighlighterColor(c.hex)
                          : setPenColor(c.hex)
                      }
                      className={`w-5 h-5 rounded-full border transition-transform cursor-pointer ${
                        selected
                          ? 'scale-115 ring-2 ring-emerald-500 ring-offset-1 ring-offset-white dark:ring-offset-[#141418] border-zinc-400'
                          : 'border-zinc-300 dark:border-zinc-600 hover:scale-110'
                      }`}
                      style={{ backgroundColor: swatchBg }}
                    />
                  );
                })}
              </div>
            )}

            {/* Stroke Width Selector */}
            <div
              className="flex items-center gap-1 pl-1 border-l border-zinc-200 dark:border-zinc-800"
              role="group"
              aria-label="Stroke thickness"
            >
              {STROKE_SIZES.map((s) => {
                const active = strokeSize === s.size;
                return (
                  <button
                    key={s.id}
                    type="button"
                    title={`${s.label} stroke`}
                    onClick={() => setStrokeSize(s.size)}
                    className={`w-7 h-7 rounded-md flex items-center justify-center transition-colors cursor-pointer ${
                      active
                        ? 'bg-zinc-900/10 dark:bg-zinc-100/15 ring-1 ring-zinc-400 dark:ring-zinc-500'
                        : 'hover:bg-zinc-100 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <span
                      className={`${s.dotClass} rounded-full bg-zinc-800 dark:bg-zinc-200 block`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Paper Style Switcher */}
          <div className="flex items-center gap-1">
            <Grid3X3 className="w-3.5 h-3.5 text-zinc-400 mr-0.5 hidden sm:block" />
            {BG_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleBackgroundChange(opt.id)}
                className={`px-2 py-1 rounded-md text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  bg === opt.id
                    ? 'bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950'
                    : 'text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Drawing Stage */}
        <div
          ref={containerRef}
          className={`relative w-full select-none ${
            isFullscreen ? 'flex-1 min-h-[340px]' : 'h-[320px] sm:h-[380px]'
          }`}
        >
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishStroke}
            onPointerCancel={finishStroke}
            className={`w-full h-full block touch-none select-none ${
              tool === 'eraser' ? 'cursor-cell' : 'cursor-crosshair'
            }`}
          />

          {strokeCount === 0 && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4">
              <div
                className={`text-center text-xs px-3 py-1.5 rounded-lg ${
                  bg === 'dark'
                    ? 'text-zinc-400 bg-zinc-900/60'
                    : 'text-zinc-400 bg-white/75'
                }`}
              >
                Page {activePageIndex + 1} · Draw formulas, steps, or diagrams · Add unlimited pages below
              </div>
            </div>
          )}
        </div>

        {/* Unlimited Multi-Page Navigation Bar */}
        <div className="px-2.5 py-2 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/90 dark:bg-[#17171C] flex flex-wrap items-center justify-between gap-2 shrink-0">
          {/* Page Stepper + Scrollable Page Strip + Add Page */}
          <div className="flex items-center gap-1.5 min-w-0 flex-1">
            <button
              type="button"
              onClick={() => switchToPage(activePageIndex - 1)}
              disabled={activePageIndex === 0}
              title="Previous Page (PageUp)"
              aria-label="Previous page"
              className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 disabled:opacity-35 disabled:cursor-not-allowed transition-colors shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>

            <div
              className="flex items-center gap-1 overflow-x-auto max-w-[210px] sm:max-w-[360px] md:max-w-[460px] py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              role="tablist"
              aria-label="Whiteboard pages"
            >
              {pagesMeta.map((page, idx) => {
                const isActive = idx === activePageIndex;
                const hasInk = page.strokeCount > 0;
                return (
                  <button
                    key={page.id}
                    ref={(el) => {
                      pageTabRefs.current[page.id] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => switchToPage(idx)}
                    title={`Page ${idx + 1}${hasInk ? ` (${page.strokeCount} strokes)` : ' (Blank)'}`}
                    className={`relative min-w-[28px] h-7 px-2 rounded-md text-xs font-mono tabular-nums font-medium transition-colors whitespace-nowrap shrink-0 flex items-center justify-center cursor-pointer ${
                      isActive
                        ? 'bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950 shadow-xs'
                        : hasInk
                        ? 'bg-white dark:bg-zinc-800/90 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-700'
                        : 'text-zinc-500 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <span>{idx + 1}</span>
                    {hasInk && !isActive && (
                      <span
                        className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-emerald-500"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => switchToPage(activePageIndex + 1)}
              disabled={activePageIndex >= totalPages - 1}
              title="Next Page (PageDown)"
              aria-label="Next page"
              className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 disabled:opacity-35 disabled:cursor-not-allowed transition-colors shrink-0 cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={handleAddPage}
              title="Add a new blank page (unlimited)"
              className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium transition-colors flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New Page</span>
            </button>
          </div>

          {/* Page Readout + Duplicate + Delete Page */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[11px] font-mono tabular-nums text-zinc-500 dark:text-zinc-400 whitespace-nowrap">
              Page {activePageIndex + 1} / {totalPages}
              {totalStrokeCount > 0 && (
                <>
                  {' '}· {totalStrokeCount} {totalStrokeCount === 1 ? 'stroke' : 'strokes'}
                </>
              )}
            </span>

            <button
              type="button"
              onClick={handleDuplicatePage}
              title="Duplicate current page"
              aria-label="Duplicate current page"
              className="p-1.5 rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
            </button>

            {totalPages > 1 &&
              (confirmDeletePage ? (
                <div className="flex items-center gap-1.5 text-[11px]">
                  <span className="text-zinc-600 dark:text-zinc-300 whitespace-nowrap">
                    Delete Pg {activePageIndex + 1}?
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDeleteCurrentPage(true)}
                    className="px-2 py-1 rounded-md bg-rose-600 hover:bg-rose-500 text-white font-medium whitespace-nowrap cursor-pointer"
                  >
                    Delete
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeletePage(false)}
                    className="px-1.5 py-1 rounded-md text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 whitespace-nowrap cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => handleDeleteCurrentPage(false)}
                  title={`Delete Page ${activePageIndex + 1}`}
                  aria-label={`Delete page ${activePageIndex + 1}`}
                  className="p-1.5 rounded-lg text-zinc-600 dark:text-zinc-300 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              ))}
          </div>
        </div>
      </div>
    </div>
  );

  return boardContent;
};

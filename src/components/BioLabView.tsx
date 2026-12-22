import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  FileUp,
  Layers,
  List,
  Loader2,
  Maximize2,
  Microscope,
  RotateCcw,
  Search,
  Shuffle,
  SquareDashedMousePointer,
  Trash2,
  Upload,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  BIO_LAB_CHAPTERS,
  BIO_LAB_VISUALS,
  BioClassLevel,
  BioLabVisual,
  BioVisualKind,
} from '../data/bioLabData';
import { BIO_LAB_AUTO_MASKS } from '../data/bioLabMasks';
import { useBackButtonLayer } from '../utils/backNavigation';
import {
  BIO_LAB_REQUIRED_PAGES,
  MissingBioLabPdfError,
  RenderedBioVisual,
  clearLocalBioLabPdf,
  getBioLabLocalPdfStatus,
  getCachedBioVisualImage,
  prefetchBioVisual,
  renderBioVisualImage,
  saveLocalBioLabPdf,
} from '../utils/bioLabPdfCache';
import { MOTION_EASE } from './MotionPrimitives';

type SlotStatus = 'mastered' | 'revise';
type FilterStatus = 'all' | 'unmastered' | 'revise' | 'mastered';
type ViewMode = 'focus' | 'sequence';

interface CustomLabelMask {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

interface ActiveLabelMask {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  source: 'auto' | 'custom';
  autoIndex?: number;
}

interface PersistedBioLabState {
  slotStatus: Record<string, SlotStatus>;
  customMasks: Record<string, CustomLabelMask[]>;
  hiddenAutoMasks: Record<string, number[]>;
  lastVisualId?: string;
}

const STORAGE_KEY = 'ncert_bio_lab_progress_v2';
const LEGACY_STORAGE_KEY = 'ncert_bio_lab_progress_v1';
const PAGE_SIZE = 10;

const KIND_LABELS: Record<BioVisualKind, string> = {
  diagram: 'Diagram',
  table: 'Table',
  chart: 'Chart',
};

const TOTAL_AUTO_MASKS = Object.values(BIO_LAB_AUTO_MASKS).reduce(
  (sum, list) => sum + list.length,
  0
);

function loadProgress(): PersistedBioLabState {
  if (typeof window === 'undefined') {
    return { slotStatus: {}, customMasks: {}, hiddenAutoMasks: {} };
  }
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ||
      window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return { slotStatus: {}, customMasks: {}, hiddenAutoMasks: {} };
    const parsed = JSON.parse(raw) as Partial<PersistedBioLabState>;
    return {
      slotStatus:
        parsed.slotStatus && typeof parsed.slotStatus === 'object' ? parsed.slotStatus : {},
      customMasks:
        parsed.customMasks && typeof parsed.customMasks === 'object' ? parsed.customMasks : {},
      hiddenAutoMasks:
        parsed.hiddenAutoMasks && typeof parsed.hiddenAutoMasks === 'object'
          ? parsed.hiddenAutoMasks
          : {},
      lastVisualId: typeof parsed.lastVisualId === 'string' ? parsed.lastVisualId : undefined,
    };
  } catch {
    return { slotStatus: {}, customMasks: {}, hiddenAutoMasks: {} };
  }
}

function saveProgress(state: PersistedBioLabState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

function getEffectiveMasksForVisual(
  visualId: string,
  customMasksMap: Record<string, CustomLabelMask[]>,
  hiddenAutoMap: Record<string, number[]>
): ActiveLabelMask[] {
  const autoTuples = BIO_LAB_AUTO_MASKS[visualId] ?? [];
  const hiddenSet = new Set(hiddenAutoMap[visualId] ?? []);
  const out: ActiveLabelMask[] = [];

  for (let i = 0; i < autoTuples.length; i++) {
    if (hiddenSet.has(i)) continue;
    const [x, y, w, h] = autoTuples[i];
    out.push({
      id: `auto_${visualId}_${i}`,
      x,
      y,
      w,
      h,
      source: 'auto',
      autoIndex: i,
    });
  }

  const customs = customMasksMap[visualId] ?? [];
  for (const c of customs) {
    out.push({
      id: c.id,
      x: c.x,
      y: c.y,
      w: c.w,
      h: c.h,
      source: 'custom',
    });
  }

  return out;
}

interface BioVisualPlateProps {
  visual: BioLabVisual;
  highRes?: boolean;
  /** When true, draws opaque numbered label mask boxes over every detected label */
  masked?: boolean;
  masks?: ActiveLabelMask[];
  peekedMaskIds?: Record<string, boolean>;
  editMaskMode?: boolean;
  onTogglePeekMask?: (maskId: string) => void;
  onAddCustomMask?: (mask: CustomLabelMask) => void;
  onRemoveMask?: (mask: ActiveLabelMask) => void;
  onInspectZoom?: () => void;
  maxImageHeightClass?: string;
  pdfRevision?: number;
  onMissingPdf?: (classLevel: BioClassLevel) => void;
  onLoadPdfClick?: (classLevel: BioClassLevel) => void;
}

const BioVisualPlate: React.FC<BioVisualPlateProps> = React.memo(
  ({
    visual,
    highRes = false,
    masked = false,
    masks = [],
    peekedMaskIds = {},
    editMaskMode = false,
    onTogglePeekMask,
    onAddCustomMask,
    onRemoveMask,
    onInspectZoom,
    maxImageHeightClass = 'max-h-[460px] sm:max-h-[540px]',
    pdfRevision = 0,
    onMissingPdf,
    onLoadPdfClick,
  }) => {
    const targetW = highRes ? 1500 : 1040;
    const [rendered, setRendered] = useState<RenderedBioVisual | null>(() =>
      getCachedBioVisualImage(visual.id, targetW)
    );
    const [loading, setLoading] = useState<boolean>(
      () => !getCachedBioVisualImage(visual.id, targetW)
    );
    const [error, setError] = useState<string | null>(null);
    const [isMissingPdf, setIsMissingPdf] = useState(false);
    const [retryNonce, setRetryNonce] = useState(0);

    const overlayRef = useRef<HTMLDivElement | null>(null);
    const [draftRect, setDraftRect] = useState<{
      startX: number;
      startY: number;
      currX: number;
      currY: number;
    } | null>(null);

    useEffect(() => {
      let cancelled = false;
      const cached = getCachedBioVisualImage(visual.id, targetW);
      if (cached) {
        setRendered(cached);
        setLoading(false);
        setError(null);
        setIsMissingPdf(false);
        return;
      }

      setRendered(null);
      setLoading(true);
      setError(null);
      setIsMissingPdf(false);

      void renderBioVisualImage(visual, targetW)
        .then((img) => {
          if (!cancelled) {
            setRendered(img);
            setLoading(false);
            setIsMissingPdf(false);
          }
        })
        .catch((err) => {
          if (!cancelled) {
            const missing = err instanceof MissingBioLabPdfError;
            setIsMissingPdf(missing);
            if (missing) {
              onMissingPdf?.(visual.classLevel);
            }
            setError(err instanceof Error ? err.message : 'Unable to load NCERT visual.');
            setLoading(false);
          }
        });

      return () => {
        cancelled = true;
      };
    }, [visual, targetW, retryNonce, pdfRevision, onMissingPdf]);

    const getNormPt = (e: React.PointerEvent<HTMLDivElement>) => {
      const rect = overlayRef.current?.getBoundingClientRect();
      if (!rect || rect.width <= 0 || rect.height <= 0) return null;
      return {
        x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
        y: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)),
      };
    };

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!editMaskMode || !onAddCustomMask || e.button !== 0) return;
      if ((e.target as HTMLElement).closest('[data-bio-mask="true"]')) return;
      const pt = getNormPt(e);
      if (!pt) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      setDraftRect({ startX: pt.x, startY: pt.y, currX: pt.x, currY: pt.y });
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!draftRect) return;
      const pt = getNormPt(e);
      if (!pt) return;
      setDraftRect((prev) => (prev ? { ...prev, currX: pt.x, currY: pt.y } : null));
    };

    const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!draftRect || !onAddCustomMask) return;
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
      const x = Math.min(draftRect.startX, draftRect.currX);
      const y = Math.min(draftRect.startY, draftRect.currY);
      const w = Math.abs(draftRect.currX - draftRect.startX);
      const h = Math.abs(draftRect.currY - draftRect.startY);
      setDraftRect(null);

      if (w < 0.02 || h < 0.015) return;
      onAddCustomMask({
        id: `cm_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        x: Math.round(x * 10000) / 10000,
        y: Math.round(y * 10000) / 10000,
        w: Math.round(w * 10000) / 10000,
        h: Math.round(h * 10000) / 10000,
      });
    };

    const handlePointerCancel = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!draftRect) return;
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
      setDraftRect(null);
    };

    if (loading) {
      return (
        <div className="w-full min-h-[220px] sm:min-h-[270px] rounded-xl bg-white border border-zinc-200 dark:border-zinc-700/80 flex flex-col items-center justify-center gap-2.5 p-6 text-zinc-500">
          <Loader2 className="w-5 h-5 animate-spin text-emerald-600" />
          <p className="text-xs font-medium">
            Rendering NCERT Class {visual.classLevel === 11 ? 'XI' : 'XII'} {visual.code}...
          </p>
        </div>
      );
    }

    if (error || !rendered) {
      const classLabel = visual.classLevel === 11 ? 'XI' : 'XII';
      return (
        <div className="w-full min-h-[190px] rounded-xl bg-white border border-zinc-200 dark:border-zinc-700/80 flex flex-col items-center justify-center gap-3 p-6 text-center">
          <p className="text-xs font-medium text-rose-600 max-w-md">
            {error || 'Could not render this NCERT visual.'}
          </p>
          <div className="flex items-center justify-center gap-2 flex-wrap">
            {isMissingPdf && onLoadPdfClick && (
              <button
                type="button"
                onClick={() => onLoadPdfClick(visual.classLevel)}
                className="h-8 px-3.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Load Class {classLabel} Diagrams PDF</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setRetryNonce((n) => n + 1)}
              className="h-8 px-3 rounded-lg border border-zinc-200 bg-zinc-50 text-xs font-medium text-zinc-700 inline-flex items-center gap-1.5 cursor-pointer hover:bg-zinc-100"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retry</span>
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="relative rounded-xl bg-white border border-zinc-200/95 dark:border-zinc-700/80 p-2.5 sm:p-4 flex items-center justify-center overflow-hidden shadow-inner">
        {onInspectZoom && !editMaskMode && (
          <button
            type="button"
            onClick={onInspectZoom}
            className="absolute top-2.5 right-2.5 z-20 h-8 px-2.5 rounded-lg bg-zinc-900/85 hover:bg-zinc-900 text-white text-[11px] font-medium inline-flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
            title="Inspect full resolution"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Zoom HD</span>
          </button>
        )}

        <div
          ref={overlayRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          className={`relative inline-block max-w-full select-none ${
            editMaskMode ? 'cursor-crosshair touch-none' : ''
          }`}
        >
          <img
            src={rendered.dataUrl}
            alt={`${visual.code} — ${visual.caption}`}
            draggable={false}
            decoding="async"
            className={`block max-w-full ${maxImageHeightClass} w-auto h-auto object-contain rounded-sm`}
          />

          {/* Auto + Custom Label Masks (Image 1 — Question State) */}
          {masked &&
            masks.map((mask, idx) => {
              const isPeeked = !editMaskMode && Boolean(peekedMaskIds[mask.id]);
              return (
                <div
                  key={mask.id}
                  data-bio-mask="true"
                  style={{
                    left: `${mask.x * 100}%`,
                    top: `${mask.y * 100}%`,
                    width: `${mask.w * 100}%`,
                    height: `${mask.h * 100}%`,
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!editMaskMode && onTogglePeekMask) {
                      onTogglePeekMask(mask.id);
                    }
                  }}
                  className={`absolute rounded-[3px] flex items-center justify-center transition-all duration-150 ${
                    editMaskMode
                      ? 'bg-emerald-950/92 border border-emerald-400 text-emerald-200 shadow-sm'
                      : isPeeked
                      ? 'bg-emerald-500/10 border border-dashed border-emerald-600/80 cursor-pointer hover:bg-emerald-500/20'
                      : 'bg-[#121921] hover:bg-[#192634] border border-emerald-400/85 text-emerald-300 shadow-[0_1px_4px_rgba(0,0,0,0.28)] cursor-pointer'
                  }`}
                  title={
                    editMaskMode
                      ? `Mask ${idx + 1} — click × to remove`
                      : isPeeked
                      ? `Label ${idx + 1} peeked — click to mask again`
                      : `Label ${idx + 1} hidden — click to peek this label`
                  }
                >
                  {!isPeeked && (
                    <span className="font-mono text-[9px] sm:text-[10px] font-bold leading-none tracking-tight select-none pointer-events-none px-0.5 truncate">
                      {idx + 1}
                    </span>
                  )}

                  {editMaskMode && onRemoveMask && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveMask(mask);
                      }}
                      className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-rose-600 hover:bg-rose-500 text-white flex items-center justify-center shadow cursor-pointer z-10"
                      aria-label={`Remove mask ${idx + 1}`}
                      title="Remove this mask"
                    >
                      <X className="w-2.5 h-2.5" />
                    </button>
                  )}
                </div>
              );
            })}

          {/* Live draft rectangle while drawing a custom mask */}
          {draftRect && (
            <div
              style={{
                left: `${Math.min(draftRect.startX, draftRect.currX) * 100}%`,
                top: `${Math.min(draftRect.startY, draftRect.currY) * 100}%`,
                width: `${Math.abs(draftRect.currX - draftRect.startX) * 100}%`,
                height: `${Math.abs(draftRect.currY - draftRect.startY) * 100}%`,
              }}
              className="absolute rounded-[3px] border-2 border-dashed border-emerald-500 bg-emerald-500/25 pointer-events-none"
            />
          )}
        </div>
      </div>
    );
  }
);

interface BioRevealSecondImageSlotProps {
  visual: BioLabVisual;
  maskCount: number;
  revealed: boolean;
  status?: SlotStatus;
  onToggleReveal: (id: string) => void;
  onSetStatus: (id: string, next?: SlotStatus) => void;
  onZoomOriginal: () => void;
  pdfRevision?: number;
  onMissingPdf?: (classLevel: BioClassLevel) => void;
  onLoadPdfClick?: (classLevel: BioClassLevel) => void;
}

/**
 * Organic-Lab-style Tap-to-Reveal Slot:
 * Before tap: compact tactile bar ("Tap to Reveal Labeled Diagram").
 * On tap: reveals the SECOND IMAGE (full unmasked original NCERT diagram with all real labels)
 * plus Revise / Got It mastery controls.
 */
const BioRevealSecondImageSlot: React.FC<BioRevealSecondImageSlotProps> = React.memo(
  ({
    visual,
    maskCount,
    revealed,
    status,
    onToggleReveal,
    onSetStatus,
    onZoomOriginal,
    pdfRevision,
    onMissingPdf,
    onLoadPdfClick,
  }) => {
    const hasLabelMasks = maskCount > 0;

    return (
      <div
        className={`rounded-2xl border-2 border-b-4 transition-colors duration-150 ${
          revealed
            ? status === 'mastered'
              ? 'border-emerald-400 dark:border-emerald-600/80 bg-emerald-50/40 dark:bg-emerald-500/[0.06]'
              : status === 'revise'
              ? 'border-amber-400 dark:border-amber-600/80 bg-amber-50/40 dark:bg-amber-500/[0.06]'
              : 'border-emerald-300 dark:border-emerald-700/70 bg-zinc-50/80 dark:bg-[#16171E]'
            : 'border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-900 bg-zinc-50/90 dark:bg-[#16171E]'
        }`}
      >
        {!revealed ? (
          <button
            type="button"
            onClick={() => onToggleReveal(visual.id)}
            className="w-full min-h-[72px] px-4 py-3.5 rounded-2xl flex items-center justify-between gap-3 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 hover:bg-zinc-100/90 dark:hover:bg-zinc-800/70 transition-colors"
            aria-expanded={false}
            aria-label={`Tap to reveal labeled diagram for ${visual.code}`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-11 h-11 rounded-lg bg-zinc-900 text-emerald-300 dark:bg-zinc-100 dark:text-zinc-950 font-mono text-xs font-bold tabular-nums flex items-center justify-center shrink-0">
                {hasLabelMasks ? `${maskCount}` : `#${visual.order}`}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {hasLabelMasks
                    ? `Tap to Reveal Labeled ${KIND_LABELS[visual.kind]}`
                    : 'Tap to Reveal Figure Name & Original Plate'}
                </p>
                <div className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-2 flex-wrap">
                  <span>
                    {hasLabelMasks
                      ? `${maskCount} ${maskCount === 1 ? 'label' : 'labels'} masked above · Tap to show original unmasked image`
                      : 'Caption hidden · Tap to reveal NCERT identification'}
                  </span>
                  {status === 'mastered' && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                        Mastered
                      </span>
                    </>
                  )}
                  {status === 'revise' && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-amber-600 dark:text-amber-400 font-medium">
                        Marked for revision
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0 text-zinc-600 dark:text-zinc-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
              <Eye className="w-4 h-4" />
              <span className="text-xs font-medium hidden sm:inline whitespace-nowrap">
                Reveal
              </span>
            </div>
          </button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: MOTION_EASE }}
            className="p-3.5 sm:p-4 space-y-3"
          >
            {/* Header row of Revealed Second Image */}
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                  Original Labeled {KIND_LABELS[visual.kind]}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-zinc-700 dark:text-zinc-300 font-medium">
                  {visual.code}
                </span>
                {status === 'mastered' && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                      Mastered
                    </span>
                  </>
                )}
                {status === 'revise' && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-amber-600 dark:text-amber-400 font-medium">
                      Revise Again
                    </span>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() => onToggleReveal(visual.id)}
                className="h-8 px-2.5 rounded-lg text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <EyeOff className="w-3.5 h-3.5" />
                <span>Hide</span>
              </button>
            </div>

            {/* Revealed Caption (especially useful for unlabeled photos!) */}
            {!hasLabelMasks && (
              <div className="rounded-lg bg-emerald-500/[0.06] border border-emerald-500/25 px-3.5 py-2.5">
                <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {visual.caption}
                </p>
                <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                  Class {visual.classLevel === 11 ? 'XI' : 'XII'} · Chapter {visual.chapterNum}:{' '}
                  {visual.chapterTitle} ({visual.sourcePage})
                </p>
              </div>
            )}

            {/* SECOND IMAGE — Unmasked Original NCERT Diagram with all labels visible */}
            <BioVisualPlate
              visual={visual}
              masked={false}
              onInspectZoom={onZoomOriginal}
              maxImageHeightClass="max-h-[480px] sm:max-h-[560px]"
              pdfRevision={pdfRevision}
              onMissingPdf={onMissingPdf}
              onLoadPdfClick={onLoadPdfClick}
            />

            {/* Mastery Action Row (matches Organic Lab) */}
            <div className="flex items-center justify-between gap-2 pt-0.5 flex-wrap">
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                Compare masked labels above with the original NCERT labeling
              </p>

              <div className="flex items-center gap-2 ml-auto">
                <button
                  type="button"
                  onClick={() =>
                    onSetStatus(visual.id, status === 'revise' ? undefined : 'revise')
                  }
                  className={`h-9 px-3.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 border border-b-4 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    status === 'revise'
                      ? 'border-amber-600 border-b-amber-700 bg-amber-400 text-zinc-950'
                      : 'border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:border-amber-400'
                  }`}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Revise</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onSetStatus(visual.id, status === 'mastered' ? undefined : 'mastered')
                  }
                  className={`h-9 px-4 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 border border-b-4 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    status === 'mastered'
                      ? 'border-emerald-600 border-b-emerald-700 bg-emerald-500 text-white'
                      : 'border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:border-emerald-500 hover:text-emerald-600 dark:hover:text-emerald-400'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Got It</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    );
  }
);

interface BioLabViewProps {
  introTriggerNonce?: number;
  onNotify?: (message: string) => void;
}

export const BioLabView: React.FC<BioLabViewProps> = ({ onNotify }) => {
  const [persisted, setPersisted] = useState<PersistedBioLabState>(() => loadProgress());

  const [classFilter, setClassFilter] = useState<'all' | BioClassLevel>('all');
  const [kindFilter, setKindFilter] = useState<'all' | BioVisualKind>('all');
  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('focus');
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(null);

  const [focusIndex, setFocusIndex] = useState(0);
  const [listPage, setListPage] = useState(0);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [jumpInput, setJumpInput] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  // Per-visual label mask peek & edit state
  const [editMaskVisualId, setEditMaskVisualId] = useState<string | null>(null);
  const [peekedMasksByVisual, setPeekedMasksByVisual] = useState<
    Record<string, Record<string, boolean>>
  >({});

  // Lightbox zoom modal state
  const [zoomState, setZoomState] = useState<{
    visual: BioLabVisual;
    showMasked: boolean;
  } | null>(null);
  const [lightboxScale, setLightboxScale] = useState(1);

  useBackButtonLayer(confirmReset, () => setConfirmReset(false));
  useBackButtonLayer(Boolean(editMaskVisualId), () => setEditMaskVisualId(null));
  useBackButtonLayer(Boolean(zoomState), () => {
    setZoomState(null);
    setLightboxScale(1);
  });

  // Missing-PDF resilience & persistent IndexedDB PDF loader
  const [pdfRevision, setPdfRevision] = useState(0);
  const [missingClassPdfs, setMissingClassPdfs] = useState<Partial<Record<BioClassLevel, boolean>>>(
    {}
  );
  const [localPdfStatus, setLocalPdfStatus] = useState<Record<BioClassLevel, boolean>>({
    11: false,
    12: false,
  });
  const [uploadingClassPdf, setUploadingClassPdf] = useState<BioClassLevel | null>(null);
  const fileInput11Ref = useRef<HTMLInputElement | null>(null);
  const fileInput12Ref = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    void getBioLabLocalPdfStatus().then((status) => setLocalPdfStatus(status));
  }, [pdfRevision]);

  const handleMissingPdf = useCallback((classLevel: BioClassLevel) => {
    setMissingClassPdfs((prev) => (prev[classLevel] ? prev : { ...prev, [classLevel]: true }));
  }, []);

  const handleTriggerPdfUpload = useCallback((classLevel: BioClassLevel) => {
    if (classLevel === 11) {
      fileInput11Ref.current?.click();
    } else {
      fileInput12Ref.current?.click();
    }
  }, []);

  const handlePdfFileSelected = useCallback(
    async (classLevel: BioClassLevel, e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      e.target.value = '';
      if (!file) return;

      setUploadingClassPdf(classLevel);
      try {
        const { pageCount } = await saveLocalBioLabPdf(classLevel, file);
        setMissingClassPdfs((prev) => ({ ...prev, [classLevel]: false }));
        setPdfRevision((r) => r + 1);
        onNotify?.(
          `Loaded Class ${classLevel === 11 ? 'XI' : 'XII'} NCERT Diagrams PDF (${pageCount} pages). Saved locally for offline use.`
        );
      } catch (err) {
        onNotify?.(
          err instanceof Error ? err.message : 'Failed to read the selected PDF file.'
        );
      } finally {
        setUploadingClassPdf(null);
      }
    },
    [onNotify]
  );

  const handleClearLocalPdf = useCallback(
    async (classLevel: BioClassLevel) => {
      await clearLocalBioLabPdf(classLevel);
      setPdfRevision((r) => r + 1);
      onNotify?.(
        `Removed locally stored Class ${classLevel === 11 ? 'XI' : 'XII'} Diagrams PDF.`
      );
    },
    [onNotify]
  );

  const didMountSaveRef = useRef(false);
  useEffect(() => {
    if (!didMountSaveRef.current) {
      didMountSaveRef.current = true;
      return;
    }
    const timer = window.setTimeout(() => {
      saveProgress(persisted);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [persisted]);

  // Reset chapter filter if class filter hides currently selected chapter
  useEffect(() => {
    if (chapterFilter === 'all' || classFilter === 'all') return;
    const ch = BIO_LAB_CHAPTERS.find((c) => c.id === chapterFilter);
    if (ch && ch.classLevel !== classFilter) {
      setChapterFilter('all');
    }
  }, [classFilter, chapterFilter]);

  const availableChapters = useMemo(() => {
    if (classFilter === 'all') return BIO_LAB_CHAPTERS;
    return BIO_LAB_CHAPTERS.filter((c) => c.classLevel === classFilter);
  }, [classFilter]);

  const stats = useMemo(() => {
    let mastered = 0;
    let revise = 0;
    for (const v of BIO_LAB_VISUALS) {
      const st = persisted.slotStatus[v.id];
      if (st === 'mastered') mastered++;
      else if (st === 'revise') revise++;
    }
    const total = BIO_LAB_VISUALS.length;
    const unmastered = total - mastered;
    const pct = total > 0 ? Math.round((mastered / total) * 100) : 0;
    return { total, mastered, revise, unmastered, pct };
  }, [persisted.slotStatus]);

  const filteredVisuals = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = BIO_LAB_VISUALS.filter((visual) => {
      if (classFilter !== 'all' && visual.classLevel !== classFilter) return false;
      if (kindFilter !== 'all' && visual.kind !== kindFilter) return false;
      if (chapterFilter !== 'all' && visual.chapterId !== chapterFilter) return false;

      const st = persisted.slotStatus[visual.id];
      if (statusFilter === 'mastered' && st !== 'mastered') return false;
      if (statusFilter === 'revise' && st !== 'revise') return false;
      if (statusFilter === 'unmastered' && st === 'mastered') return false;

      if (q) {
        const hay = `${visual.order} #${visual.order} class ${visual.classLevel} ${visual.code} ${visual.caption} ${visual.chapterTitle} ${visual.sourcePage} ${visual.kind}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (shuffledOrder) {
      const rank = new Map<string, number>();
      shuffledOrder.forEach((id, idx) => rank.set(id, idx));
      list = [...list].sort((a, b) => (rank.get(a.id) ?? 0) - (rank.get(b.id) ?? 0));
    }

    return list;
  }, [
    classFilter,
    kindFilter,
    chapterFilter,
    statusFilter,
    searchQuery,
    persisted.slotStatus,
    shuffledOrder,
  ]);

  // Restore last viewed visual on mount
  const initializedRef = useRef(false);
  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;
    if (persisted.lastVisualId) {
      const idx = filteredVisuals.findIndex((v) => v.id === persisted.lastVisualId);
      if (idx >= 0) setFocusIndex(idx);
    }
  }, [filteredVisuals, persisted.lastVisualId]);

  const skipNextPageResetRef = useRef(false);
  useEffect(() => {
    setFocusIndex((prev) => {
      if (filteredVisuals.length === 0) return 0;
      return Math.min(prev, filteredVisuals.length - 1);
    });
    if (skipNextPageResetRef.current) {
      skipNextPageResetRef.current = false;
      return;
    }
    setListPage(0);
  }, [filteredVisuals.length, classFilter, kindFilter, chapterFilter, statusFilter, searchQuery]);

  const currentFocusVisual = filteredVisuals[focusIndex] ?? null;

  useEffect(() => {
    if (!currentFocusVisual) return;
    setPersisted((prev) =>
      prev.lastVisualId === currentFocusVisual.id
        ? prev
        : { ...prev, lastVisualId: currentFocusVisual.id }
    );
  }, [currentFocusVisual?.id]);

  // Prefetch next & previous NCERT PDF diagrams in Focus mode for zero-wait transitions
  useEffect(() => {
    if (viewMode !== 'focus' || filteredVisuals.length === 0) return;
    const next = filteredVisuals[focusIndex + 1];
    const prev = filteredVisuals[focusIndex - 1];
    if (next) prefetchBioVisual(next);
    if (prev) prefetchBioVisual(prev);
  }, [viewMode, focusIndex, filteredVisuals]);

  const totalListPages = Math.max(1, Math.ceil(filteredVisuals.length / PAGE_SIZE));
  const pagedListVisuals = useMemo(() => {
    const start = listPage * PAGE_SIZE;
    return filteredVisuals.slice(start, start + PAGE_SIZE);
  }, [filteredVisuals, listPage]);

  const handleToggleReveal = useCallback((id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const handleSetStatus = useCallback((id: string, next?: SlotStatus) => {
    setPersisted((prev) => {
      const nextMap = { ...prev.slotStatus };
      if (!next) delete nextMap[id];
      else nextMap[id] = next;
      return { ...prev, slotStatus: nextMap };
    });
  }, []);

  const handleTogglePeekMask = useCallback((visualId: string, maskId: string) => {
    setPeekedMasksByVisual((prev) => {
      const cur = prev[visualId] ?? {};
      return {
        ...prev,
        [visualId]: { ...cur, [maskId]: !cur[maskId] },
      };
    });
  }, []);

  const handleResetPeeksForVisual = useCallback((visualId: string) => {
    setPeekedMasksByVisual((prev) => {
      if (!prev[visualId]) return prev;
      const next = { ...prev };
      delete next[visualId];
      return next;
    });
  }, []);

  const handleAddCustomMask = useCallback((visualId: string, mask: CustomLabelMask) => {
    setPersisted((prev) => ({
      ...prev,
      customMasks: {
        ...prev.customMasks,
        [visualId]: [...(prev.customMasks[visualId] ?? []), mask],
      },
    }));
  }, []);

  const handleRemoveMask = useCallback((visualId: string, mask: ActiveLabelMask) => {
    if (mask.source === 'custom') {
      setPersisted((prev) => ({
        ...prev,
        customMasks: {
          ...prev.customMasks,
          [visualId]: (prev.customMasks[visualId] ?? []).filter((m) => m.id !== mask.id),
        },
      }));
    } else if (typeof mask.autoIndex === 'number') {
      const idxToHide = mask.autoIndex;
      setPersisted((prev) => {
        const cur = prev.hiddenAutoMasks[visualId] ?? [];
        if (cur.includes(idxToHide)) return prev;
        return {
          ...prev,
          hiddenAutoMasks: {
            ...prev.hiddenAutoMasks,
            [visualId]: [...cur, idxToHide],
          },
        };
      });
    }
  }, []);

  const handleResetVisualMasks = useCallback(
    (visualId: string) => {
      setPersisted((prev) => {
        const nextCustom = { ...prev.customMasks };
        const nextHidden = { ...prev.hiddenAutoMasks };
        delete nextCustom[visualId];
        delete nextHidden[visualId];
        return { ...prev, customMasks: nextCustom, hiddenAutoMasks: nextHidden };
      });
      handleResetPeeksForVisual(visualId);
      onNotify?.('Restored default auto-masked labels for this diagram.');
    },
    [handleResetPeeksForVisual, onNotify]
  );

  const handleShuffle = useCallback(() => {
    if (shuffledOrder) {
      setShuffledOrder(null);
      setFocusIndex(0);
      setListPage(0);
      onNotify?.('Restored textbook chapter sequence.');
      return;
    }
    const ids = BIO_LAB_VISUALS.map((v) => v.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffledOrder(ids);
    setFocusIndex(0);
    setListPage(0);
    onNotify?.('Shuffled all 250 NCERT Biology diagrams & tables.');
  }, [shuffledOrder, onNotify]);

  const handleJumpToOrder = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const num = parseInt(jumpInput.trim(), 10);
      if (!Number.isFinite(num) || num < 1 || num > BIO_LAB_VISUALS.length) {
        onNotify?.(`Enter a diagram number between 1 and ${BIO_LAB_VISUALS.length}.`);
        return;
      }

      let targetIdx = filteredVisuals.findIndex((v) => v.order === num);
      if (targetIdx === -1) {
        skipNextPageResetRef.current = true;
        setClassFilter('all');
        setKindFilter('all');
        setChapterFilter('all');
        setStatusFilter('all');
        setSearchQuery('');
        setShuffledOrder(null);
        targetIdx = BIO_LAB_VISUALS.findIndex((v) => v.order === num);
      }

      if (targetIdx >= 0) {
        if (viewMode === 'focus') {
          setFocusIndex(targetIdx);
        } else {
          setListPage(Math.floor(targetIdx / PAGE_SIZE));
        }
        setJumpInput('');
      }
    },
    [jumpInput, filteredVisuals, viewMode, onNotify]
  );

  const handleResetProgress = useCallback(() => {
    setPersisted({ slotStatus: {}, customMasks: {}, hiddenAutoMasks: {} });
    setRevealedIds({});
    setPeekedMasksByVisual({});
    setEditMaskVisualId(null);
    setConfirmReset(false);
    onNotify?.('Bio Lab mastery progress reset.');
  }, [onNotify]);

  const handleRevealPageAll = useCallback(() => {
    const targets =
      viewMode === 'focus'
        ? currentFocusVisual
          ? [currentFocusVisual]
          : []
        : pagedListVisuals;
    const allOpen = targets.length > 0 && targets.every((v) => revealedIds[v.id]);
    setRevealedIds((prev) => {
      const next = { ...prev };
      for (const v of targets) {
        next[v.id] = !allOpen;
      }
      return next;
    });
  }, [viewMode, currentFocusVisual, pagedListVisuals, revealedIds]);

  // Keyboard shortcuts: Space reveals/hides second image; Left/Right navigates; Escape closes lightbox
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (zoomState) {
        if (e.key === 'Escape') {
          setZoomState(null);
          setLightboxScale(1);
        }
        return;
      }
      if (viewMode !== 'focus' || !currentFocusVisual) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setEditMaskVisualId(null);
        setFocusIndex((i) => Math.min(filteredVisuals.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setEditMaskVisualId(null);
        setFocusIndex((i) => Math.max(0, i - 1));
      } else if (e.key === ' ') {
        e.preventDefault();
        handleToggleReveal(currentFocusVisual.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomState, viewMode, currentFocusVisual, filteredVisuals.length, handleToggleReveal]);

  const renderVisualCard = (visual: BioLabVisual) => {
    const revealed = Boolean(revealedIds[visual.id]);
    const status = persisted.slotStatus[visual.id];
    const masks = getEffectiveMasksForVisual(
      visual.id,
      persisted.customMasks,
      persisted.hiddenAutoMasks
    );
    const hasLabelMasks = masks.length > 0;
    const isEditingMasks = editMaskVisualId === visual.id;
    const peekedMap = peekedMasksByVisual[visual.id] ?? {};
    const peekedCount = masks.filter((m) => peekedMap[m.id]).length;
    const hasCustomChanges =
      (persisted.customMasks[visual.id]?.length ?? 0) > 0 ||
      (persisted.hiddenAutoMasks[visual.id]?.length ?? 0) > 0;

    return (
      <div
        key={visual.id}
        className="rounded-3xl border-2 border-b-4 border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-900 bg-white dark:bg-[#14151D] overflow-hidden"
      >
        {/* Card Header — Clean Metadata, Zero Pill Clutter */}
        <div className="px-4 sm:px-5 py-3 border-b border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between gap-2 flex-wrap">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 flex-wrap">
              <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100 tabular-nums">
                #{visual.order}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-emerald-700 dark:text-emerald-400">
                Class {visual.classLevel === 11 ? 'XI' : 'XII'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono font-medium text-zinc-700 dark:text-zinc-300">
                {visual.code}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{visual.sourcePage}</span>
            </div>
            <p className="mt-0.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100 leading-snug">
              {hasLabelMasks || revealed
                ? visual.caption
                : `Ch. ${visual.chapterNum}: ${visual.chapterTitle} — Identify this NCERT ${KIND_LABELS[visual.kind].toLowerCase()}`}
            </p>
            {(hasLabelMasks || revealed) && (
              <p className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                Ch. {visual.chapterNum}: {visual.chapterTitle}
              </p>
            )}
          </div>

          {/* Right Toolbar: Re-mask peeks + Edit Masks */}
          <div className="flex items-center gap-1.5 shrink-0">
            {peekedCount > 0 && !isEditingMasks && (
              <button
                type="button"
                onClick={() => handleResetPeeksForVisual(visual.id)}
                className="h-8 px-2.5 rounded-lg text-xs font-medium border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                Re-mask ({peekedCount})
              </button>
            )}

            <button
              type="button"
              onClick={() => setEditMaskVisualId(isEditingMasks ? null : visual.id)}
              className={`h-8 px-2.5 rounded-lg text-xs font-medium border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                isEditingMasks
                  ? 'border-emerald-500 bg-emerald-600 text-white'
                  : 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:border-emerald-400'
              }`}
              title="Add or remove label mask boxes on this diagram"
            >
              <SquareDashedMousePointer className="w-3.5 h-3.5" />
              <span>{isEditingMasks ? 'Done Editing' : 'Edit Masks'}</span>
            </button>
          </div>
        </div>

        {/* Body: Image 1 (Masked Diagram) + Image 2 (Tap-to-Reveal Original Labeled Diagram) */}
        <div className="p-4 sm:p-5 space-y-4">
          {/* Edit Masks Helper Bar */}
          {isEditingMasks && (
            <div className="flex items-center justify-between gap-2 flex-wrap rounded-xl bg-emerald-500/[0.08] border border-emerald-500/30 px-3.5 py-2 text-xs text-emerald-900 dark:text-emerald-200">
              <span>
                Drag across any label to add a new mask, or click <strong>×</strong> on a mask box
                to remove it.
              </span>
              {hasCustomChanges && (
                <button
                  type="button"
                  onClick={() => handleResetVisualMasks(visual.id)}
                  className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-300 hover:underline cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Reset Auto Masks</span>
                </button>
              )}
            </div>
          )}

          {/* IMAGE 1 — Masked NCERT Diagram (Question Plate) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              <span>
                {hasLabelMasks
                  ? `Masked ${KIND_LABELS[visual.kind]} · ${masks.length} ${
                      masks.length === 1 ? 'label' : 'labels'
                    } hidden`
                  : `Unlabeled NCERT ${KIND_LABELS[visual.kind]} · Tap below to identify`}
              </span>
              {hasLabelMasks && !isEditingMasks && (
                <span className="hidden sm:inline text-zinc-400 dark:text-zinc-500">
                  Tip: Click any numbered box to peek one label
                </span>
              )}
            </div>

            <BioVisualPlate
              visual={visual}
              masked={hasLabelMasks || isEditingMasks}
              masks={masks}
              peekedMaskIds={peekedMap}
              editMaskMode={isEditingMasks}
              onTogglePeekMask={(maskId) => handleTogglePeekMask(visual.id, maskId)}
              onAddCustomMask={(m) => handleAddCustomMask(visual.id, m)}
              onRemoveMask={(m) => handleRemoveMask(visual.id, m)}
              onInspectZoom={() => {
                setLightboxScale(1);
                setZoomState({ visual, showMasked: hasLabelMasks });
              }}
              pdfRevision={pdfRevision}
              onMissingPdf={handleMissingPdf}
              onLoadPdfClick={handleTriggerPdfUpload}
            />
          </div>

          {/* IMAGE 2 — Organic-Lab-Style Tap-to-Reveal Original Labeled Diagram */}
          <BioRevealSecondImageSlot
            visual={visual}
            maskCount={masks.length}
            revealed={revealed}
            status={status}
            onToggleReveal={handleToggleReveal}
            onSetStatus={handleSetStatus}
            onZoomOriginal={() => {
              setLightboxScale(1);
              setZoomState({ visual, showMasked: false });
            }}
            pdfRevision={pdfRevision}
            onMissingPdf={handleMissingPdf}
            onLoadPdfClick={handleTriggerPdfUpload}
          />
        </div>
      </div>
    );
  };

  const pageTargets =
    viewMode === 'focus'
      ? currentFocusVisual
        ? [currentFocusVisual]
        : []
      : pagedListVisuals;
  const isPageAllRevealed =
    pageTargets.length > 0 && pageTargets.every((v) => revealedIds[v.id]);

  return (
    <>
      <div className="max-w-5xl mx-auto pb-20 space-y-5">
        {/* Duolingo-Style Compact Header */}
        <section className="rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500 border-2 border-emerald-400 border-b-4 border-b-emerald-700 flex items-center justify-center text-white shrink-0">
                <Microscope className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-zinc-950 dark:text-zinc-50 leading-none truncate">
                  Bio Lab
                </h1>
                <p className="mt-1 text-xs font-mono font-bold text-zinc-500 dark:text-zinc-400 tabular-nums">
                  {BIO_LAB_VISUALS.length} diagrams · {stats.mastered} mastered
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="h-9 px-3 rounded-xl border border-b-4 border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-800 bg-white dark:bg-zinc-900 text-xs font-extrabold text-zinc-600 dark:text-zinc-300 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-300 dark:hover:border-rose-800 inline-flex items-center gap-1.5 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              ) : (
                <div className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleResetProgress}
                    className="h-9 px-3 rounded-xl bg-rose-500 hover:bg-rose-400 border-b-4 border-rose-700 text-white text-xs font-extrabold transition-all cursor-pointer"
                  >
                    Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="h-9 px-2.5 rounded-xl border-2 border-zinc-200 dark:border-zinc-700 text-xs font-bold text-zinc-600 dark:text-zinc-300 cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mastery Progress Bar */}
          <div className="pt-3 border-t-2 border-zinc-100 dark:border-zinc-800/80">
            <div className="flex items-center justify-between text-xs mb-1.5 gap-2 flex-wrap">
              <div className="flex items-center gap-3 text-zinc-600 dark:text-zinc-400 font-semibold tabular-nums flex-wrap">
                <span>
                  <strong className="font-mono text-emerald-600 dark:text-emerald-400">
                    {stats.mastered}
                  </strong>{' '}
                  Mastered
                </span>
                <span className="text-zinc-300 dark:text-zinc-700">|</span>
                <span>
                  <strong className="font-mono text-amber-600 dark:text-amber-400">{stats.revise}</strong>{' '}
                  Revise
                </span>
                <span className="text-zinc-300 dark:text-zinc-700">|</span>
                <span>
                  <strong className="font-mono">{stats.unmastered}</strong> Remaining
                </span>
              </div>
              <span className="font-mono font-extrabold text-zinc-900 dark:text-zinc-100 tabular-nums">
                {stats.pct}%
              </span>
            </div>
            <div className="h-3.5 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden p-0.5">
              <div
                className="relative h-full rounded-full bg-emerald-500 transition-all duration-300 overflow-hidden"
                style={{ width: `${stats.pct}%` }}
              >
                <div className="h-1 w-full rounded-full bg-white/30 mt-0.5" />
              </div>
            </div>
          </div>
        </section>

        {/* Hidden PDF File Inputs for Persistent Local Fallback */}
        <input
          ref={fileInput11Ref}
          type="file"
          accept="application/pdf,.pdf"
          className="hidden"
          onChange={(e) => void handlePdfFileSelected(11, e)}
        />
        <input
          ref={fileInput12Ref}
          type="file"
          accept="application/pdf,.pdf"
          className="hidden"
          onChange={(e) => void handlePdfFileSelected(12, e)}
        />

        {/* Missing Server PDFs Setup Banner */}
        {(missingClassPdfs[11] ||
          missingClassPdfs[12] ||
          localPdfStatus[11] ||
          localPdfStatus[12]) && (
          <section className="rounded-2xl border border-amber-500/35 bg-amber-500/[0.06] dark:bg-amber-500/[0.08] p-4 shadow-sm space-y-2.5">
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div className="flex items-start gap-2.5 min-w-0">
                <FileUp className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="text-xs text-zinc-700 dark:text-zinc-200 space-y-0.5">
                  <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                    {missingClassPdfs[11] || missingClassPdfs[12]
                      ? 'NCERT Biology Diagram PDFs needed on this server'
                      : 'Using locally saved NCERT Biology Diagram PDFs'}
                  </p>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    {missingClassPdfs[11] || missingClassPdfs[12]
                      ? 'Select your Class XI (105+ pages) and Class XII (56+ pages) NCERT Diagrams/Charts/Tables PDFs below—they stay saved in your browser offline.'
                      : 'Loaded from browser storage so all 250 masked diagrams render offline.'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  disabled={uploadingClassPdf === 11}
                  onClick={() => handleTriggerPdfUpload(11)}
                  className={`h-8 px-3 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60 ${
                    localPdfStatus[11]
                      ? 'border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  }`}
                >
                  {uploadingClassPdf === 11 ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : localPdfStatus[11] ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Upload className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {localPdfStatus[11]
                      ? 'Class XI Loaded'
                      : `Load Class XI PDF (${BIO_LAB_REQUIRED_PAGES[11]}+ p)`}
                  </span>
                </button>

                {localPdfStatus[11] && (
                  <button
                    type="button"
                    onClick={() => void handleClearLocalPdf(11)}
                    className="h-8 w-8 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-500 hover:text-rose-600 inline-flex items-center justify-center cursor-pointer"
                    title="Remove local Class XI PDF"
                    aria-label="Remove local Class XI PDF"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}

                <button
                  type="button"
                  disabled={uploadingClassPdf === 12}
                  onClick={() => handleTriggerPdfUpload(12)}
                  className={`h-8 px-3 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60 ${
                    localPdfStatus[12]
                      ? 'border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  }`}
                >
                  {uploadingClassPdf === 12 ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : localPdfStatus[12] ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Upload className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {localPdfStatus[12]
                      ? 'Class XII Loaded'
                      : `Load Class XII PDF (${BIO_LAB_REQUIRED_PAGES[12]}+ p)`}
                  </span>
                </button>

                {localPdfStatus[12] && (
                  <button
                    type="button"
                    onClick={() => void handleClearLocalPdf(12)}
                    className="h-8 w-8 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-500 hover:text-rose-600 inline-flex items-center justify-center cursor-pointer"
                    title="Remove local Class XII PDF"
                    aria-label="Remove local Class XII PDF"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Controls & Filters */}
        <section className="rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] p-3.5 sm:p-4 space-y-3">
          {/* Row 1: Class, Visual Kind, Chapter Dropdown, View Mode */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Class Toggle */}
            <div className="inline-flex rounded-xl border-2 border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 p-0.5">
              {(
                [
                  { id: 'all', label: 'All (250)' },
                  { id: 11, label: 'Class XI' },
                  { id: 12, label: 'Class XII' },
                ] as const
              ).map((opt) => (
                <button
                  key={String(opt.id)}
                  type="button"
                  onClick={() => setClassFilter(opt.id)}
                  className={`h-8 px-2.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap ${
                    classFilter === opt.id
                      ? 'bg-emerald-500 text-white shadow-2xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Type Toggle */}
            <div className="inline-flex rounded-xl border-2 border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 p-0.5 overflow-x-auto no-scrollbar max-w-full">
              {(
                [
                  { id: 'all', label: 'All Types' },
                  { id: 'diagram', label: 'Diagrams' },
                  { id: 'table', label: 'Tables' },
                  { id: 'chart', label: 'Charts' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setKindFilter(opt.id)}
                  className={`h-8 px-2.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap ${
                    kindFilter === opt.id
                      ? 'bg-emerald-500 text-white shadow-2xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Chapter Select */}
            <select
              value={chapterFilter}
              onChange={(e) => setChapterFilter(e.target.value)}
              aria-label="Filter by NCERT Biology chapter"
              className="h-9 flex-1 min-w-[200px] rounded-xl border-2 border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 text-xs font-bold text-zinc-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
            >
              <option value="all">
                All Chapters ({availableChapters.length})
              </option>
              {classFilter !== 12 && (
                <optgroup label="Class XI Biology (19 Chapters)">
                  {availableChapters
                    .filter((c) => c.classLevel === 11)
                    .map((ch) => (
                      <option key={ch.id} value={ch.id}>
                        XI Ch.{ch.chapterNum}: {ch.title} ({ch.count})
                      </option>
                    ))}
                </optgroup>
              )}
              {classFilter !== 11 && (
                <optgroup label="Class XII Biology (10 Chapters)">
                  {availableChapters
                    .filter((c) => c.classLevel === 12)
                    .map((ch) => (
                      <option key={ch.id} value={ch.id}>
                        XII Ch.{ch.chapterNum}: {ch.title} ({ch.count})
                      </option>
                    ))}
                </optgroup>
              )}
            </select>

            {/* Lab Bench vs All List Mode */}
            <div className="inline-flex rounded-xl border-2 border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 p-0.5 ml-auto">
              <button
                type="button"
                onClick={() => setViewMode('focus')}
                className={`h-8 px-3 rounded-lg text-xs font-extrabold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === 'focus'
                    ? 'bg-emerald-500 text-white shadow-2xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Lab Bench</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('sequence')}
                className={`h-8 px-3 rounded-lg text-xs font-extrabold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === 'sequence'
                    ? 'bg-emerald-500 text-white shadow-2xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>All List</span>
              </button>
            </div>
          </div>

          {/* Row 2: Search, Status Filter, Shuffle, Quick Jump */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[180px]">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search figure, cell, nephron, heart, DNA..."
                className="w-full h-9 pl-8 pr-8 rounded-xl border-2 border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-semibold text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="inline-flex rounded-xl border-2 border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 p-0.5">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'unmastered', label: 'Pending' },
                  { id: 'revise', label: 'Revise' },
                  { id: 'mastered', label: 'Mastered' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setStatusFilter(opt.id)}
                  className={`h-8 px-2.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                    statusFilter === opt.id
                      ? 'bg-emerald-500 text-white shadow-2xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleShuffle}
              className={`h-9 px-3 rounded-xl border border-b-4 active:translate-y-0.5 active:border-b-2 text-xs font-extrabold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                shuffledOrder
                  ? 'border-emerald-600 border-b-emerald-700 bg-emerald-500 text-white'
                  : 'border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800'
              }`}
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>{shuffledOrder ? 'Shuffled' : 'Shuffle'}</span>
            </button>

            <form onSubmit={handleJumpToOrder} className="inline-flex items-center gap-1.5">
              <input
                type="number"
                min={1}
                max={BIO_LAB_VISUALS.length}
                value={jumpInput}
                onChange={(e) => setJumpInput(e.target.value)}
                placeholder="#1–250"
                className="w-20 h-9 px-2.5 rounded-xl border-2 border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs font-mono font-bold tabular-nums text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button
                type="submit"
                className="h-9 px-3 rounded-xl border border-b-4 border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-800 bg-white dark:bg-zinc-900 text-xs font-extrabold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer"
              >
                Go
              </button>
            </form>

            {viewMode === 'sequence' && filteredVisuals.length > 0 && (
              <button
                type="button"
                onClick={handleRevealPageAll}
                className="h-9 px-3 rounded-xl border border-b-4 border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-800 bg-white dark:bg-zinc-900 text-xs font-extrabold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800 inline-flex items-center gap-1.5 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer"
              >
                {isPageAllRevealed ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>Hide Page</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    <span>Reveal Page</span>
                  </>
                )}
              </button>
            )}
          </div>
        </section>

        {/* Empty State */}
        {filteredVisuals.length === 0 ? (
          <div className="rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] p-10 text-center space-y-3.5">
            <p className="text-sm font-black text-zinc-900 dark:text-zinc-100">
              No NCERT diagrams match the current filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setClassFilter('all');
                setKindFilter('all');
                setChapterFilter('all');
                setStatusFilter('all');
                setSearchQuery('');
              }}
              className="h-10 px-5 rounded-xl bg-emerald-500 hover:bg-emerald-400 border-2 border-emerald-600 border-b-4 border-b-emerald-700 active:translate-y-0.5 active:border-b-2 text-white text-xs font-extrabold transition-all cursor-pointer"
            >
              Clear All Filters
            </button>
          </div>
        ) : viewMode === 'focus' && currentFocusVisual ? (
          /* LAB BENCH (FOCUS) MODE */
          <div className="space-y-4">
            {/* Focus Navigator Bar */}
            <div className="flex items-center justify-between gap-2 flex-wrap px-1">
              <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">
                  {focusIndex + 1} / {filteredVisuals.length}
                </span>
                <span aria-hidden="true">·</span>
                <span className="hidden sm:inline">
                  Press <kbd className="px-1.5 py-0.5 rounded bg-zinc-200/80 dark:bg-zinc-800 font-mono text-[10px]">Space</kbd> to reveal original image,{' '}
                  <kbd className="px-1.5 py-0.5 rounded bg-zinc-200/80 dark:bg-zinc-800 font-mono text-[10px]">←</kbd>{' '}
                  <kbd className="px-1.5 py-0.5 rounded bg-zinc-200/80 dark:bg-zinc-800 font-mono text-[10px]">→</kbd> to switch
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={focusIndex <= 0}
                  onClick={() => {
                    setEditMaskVisualId(null);
                    setFocusIndex((i) => Math.max(0, i - 1));
                  }}
                  className="h-9 px-3.5 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-800 bg-white dark:bg-zinc-900 text-xs font-extrabold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1.5 active:translate-y-[1px] transition-all cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  disabled={focusIndex >= filteredVisuals.length - 1}
                  onClick={() => {
                    setEditMaskVisualId(null);
                    setFocusIndex((i) => Math.min(filteredVisuals.length - 1, i + 1));
                  }}
                  className="h-9 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 border-2 border-emerald-600 border-b-[3px] border-b-emerald-700 text-white text-xs font-extrabold disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1.5 active:translate-y-[1px] transition-all cursor-pointer"
                >
                  <span>Next</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {renderVisualCard(currentFocusVisual)}

            {/* Sticky Bottom Prev / Next Bar */}
            <div className="sticky bottom-3 z-20 flex items-center justify-between gap-2.5 p-2 rounded-2xl border-2 border-zinc-200 dark:border-zinc-700/90 bg-white/98 dark:bg-[#14151D]/98 lg:bg-white/95 lg:dark:bg-[#14151D]/95 lg:backdrop-blur-sm shadow-lg">
              <button
                type="button"
                disabled={focusIndex <= 0}
                onClick={() => {
                  setEditMaskVisualId(null);
                  setFocusIndex((i) => Math.max(0, i - 1));
                }}
                className="flex-1 sm:flex-none sm:min-w-[136px] h-10 px-4 rounded-xl border border-b-4 border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-xs sm:text-sm font-extrabold text-zinc-800 dark:text-zinc-100 disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center gap-1.5 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Prev</span>
              </button>

              <span className="font-mono text-xs sm:text-sm font-extrabold tabular-nums text-zinc-500 dark:text-zinc-400 px-2 whitespace-nowrap">
                {focusIndex + 1} / {filteredVisuals.length}
              </span>

              <button
                type="button"
                disabled={focusIndex >= filteredVisuals.length - 1}
                onClick={() => {
                  setEditMaskVisualId(null);
                  setFocusIndex((i) => Math.min(filteredVisuals.length - 1, i + 1));
                }}
                className="flex-1 sm:flex-none sm:min-w-[136px] h-10 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 border border-emerald-600 border-b-4 border-b-emerald-700 text-white text-xs sm:text-sm font-extrabold disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center gap-1.5 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          /* ALL LIST (PAGINATED) MODE */
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400 px-1 tabular-nums">
              <span>
                Showing {listPage * PAGE_SIZE + 1}–
                {Math.min((listPage + 1) * PAGE_SIZE, filteredVisuals.length)} of{' '}
                {filteredVisuals.length} visuals
              </span>
              <span>
                Page {listPage + 1} of {totalListPages}
              </span>
            </div>

            <div className="space-y-4">{pagedListVisuals.map((v) => renderVisualCard(v))}</div>

            {totalListPages > 1 && (
              <div className="flex items-center justify-between gap-2 pt-2">
                <button
                  type="button"
                  disabled={listPage <= 0}
                  onClick={() => {
                    setListPage((p) => Math.max(0, p - 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="h-10 px-4 rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-900 bg-white dark:bg-[#14151D] text-xs font-extrabold text-zinc-700 dark:text-zinc-200 disabled:opacity-40 inline-flex items-center gap-1.5 active:translate-y-[1px] transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Prev Page</span>
                </button>
                <span className="font-mono text-xs font-extrabold text-zinc-500 dark:text-zinc-400 tabular-nums">
                  {listPage + 1} / {totalListPages}
                </span>
                <button
                  type="button"
                  disabled={listPage >= totalListPages - 1}
                  onClick={() => {
                    setListPage((p) => Math.min(totalListPages - 1, p + 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="h-10 px-4 rounded-xl border-2 border-b-[3px] border-emerald-600 border-b-emerald-700 bg-emerald-500 text-xs font-extrabold text-white disabled:opacity-40 inline-flex items-center gap-1.5 active:translate-y-[1px] transition-all cursor-pointer"
                >
                  <span>Next Page</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* HD Zoom Lightbox Modal (supports instant Masked <-> Labeled switching) */}
      {zoomState && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex flex-col p-3 sm:p-6"
          onClick={() => {
            setZoomState(null);
            setLightboxScale(1);
          }}
        >
          <div
            className="max-w-5xl w-full mx-auto flex items-center justify-between gap-2 bg-zinc-900/95 border border-zinc-700/80 rounded-xl px-3.5 py-2.5 text-white mb-3 flex-wrap"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="text-xs font-mono text-emerald-400">
                Class {zoomState.visual.classLevel === 11 ? 'XI' : 'XII'} · {zoomState.visual.code}{' '}
                · {zoomState.visual.sourcePage}
              </p>
              <p className="text-sm font-semibold truncate">{zoomState.visual.caption}</p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setZoomState((prev) =>
                    prev ? { ...prev, showMasked: !prev.showMasked } : null
                  )
                }
                className={`h-8 px-2.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  zoomState.showMasked
                    ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                    : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-700'
                }`}
              >
                {zoomState.showMasked ? (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    <span>Show Labeled</span>
                  </>
                ) : (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>Show Masked</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setLightboxScale((s) => Math.max(0.75, +(s - 0.25).toFixed(2)))}
                className="w-8 h-8 rounded-lg bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center cursor-pointer"
                aria-label="Zoom out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="font-mono text-xs tabular-nums w-11 text-center">
                {Math.round(lightboxScale * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setLightboxScale((s) => Math.min(2.5, +(s + 0.25).toFixed(2)))}
                className="w-8 h-8 rounded-lg bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center cursor-pointer"
                aria-label="Zoom in"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setZoomState(null);
                  setLightboxScale(1);
                }}
                className="w-8 h-8 rounded-lg bg-zinc-800 hover:bg-rose-600 flex items-center justify-center cursor-pointer ml-1"
                aria-label="Close zoom view"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            className="flex-1 max-w-5xl w-full mx-auto overflow-auto rounded-xl bg-white flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                transform: `scale(${lightboxScale})`,
                transformOrigin: 'center center',
              }}
              className="transition-transform duration-150"
            >
              <BioVisualPlate
                visual={zoomState.visual}
                highRes
                masked={zoomState.showMasked}
                masks={getEffectiveMasksForVisual(
                  zoomState.visual.id,
                  persisted.customMasks,
                  persisted.hiddenAutoMasks
                )}
                maxImageHeightClass="max-h-[76vh]"
                pdfRevision={pdfRevision}
                onMissingPdf={handleMissingPdf}
                onLoadPdfClick={handleTriggerPdfUpload}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BioLabView;

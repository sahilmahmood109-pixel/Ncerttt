import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Eye,
  EyeOff,
  Pencil,
  PlayCircle,
  Plus,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import { AudioPhase, LineWiseBlock, LineWisePage } from '../types/linewise';
import {
  makeMaskKey,
  parseMaskedText,
  removeMaskInText,
  tokenizePlainSegment,
  updateMaskHintInText,
  wrapPlainRangeAsMask,
} from '../utils/linewiseParser';

interface EditPopoverState {
  mode: 'edit-mask' | 'create-mask';
  blockId: string;
  maskIndex?: number;
  rawStart?: number;
  rawEnd?: number;
  phrase: string;
  hintDraft: string;
}

interface LineWiseReaderProps {
  chapterTitle: string;
  chapterNumber: number;
  totalPages: number;
  pageIndex: number;
  pageQuestionCount: number;
  chapterTopicsOutline: string[];
  page: LineWisePage;
  revealedSet: Set<string>;
  hintsEnabled: boolean;
  editMode: boolean;
  audioTutorOn: boolean;
  activeAudioBlockId: string | null;
  activeAudioPhase: AudioPhase;
  isAudioPlaying: boolean;
  onToggleMask: (maskKey: string) => void;
  onUpdateBlockText: (blockId: string, newRawText: string) => void;
  onSelectAudioBlock: (blockId: string) => void;
  onListenPage: () => void;
}

export const LineWiseReader: React.FC<LineWiseReaderProps> = ({
  chapterTitle,
  chapterNumber,
  totalPages,
  pageIndex,
  pageQuestionCount,
  chapterTopicsOutline,
  page,
  revealedSet,
  hintsEnabled,
  editMode,
  audioTutorOn,
  activeAudioBlockId,
  activeAudioPhase,
  isAudioPlaying,
  onToggleMask,
  onUpdateBlockText,
  onSelectAudioBlock,
  onListenPage,
}) => {
  const [popover, setPopover] = useState<EditPopoverState | null>(null);
  const [expandedHinglishBlockId, setExpandedHinglishBlockId] = useState<string | null>(null);
  const blockRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const hintInputRef = useRef<HTMLInputElement | null>(null);

  // Close edit popover when switching pages or turning off Edit Mode
  useEffect(() => {
    setPopover(null);
  }, [page.pageNo, editMode]);

  // Auto-focus hint input when popover opens
  useEffect(() => {
    if (popover) {
      window.setTimeout(() => {
        hintInputRef.current?.focus();
        hintInputRef.current?.select();
      }, 30);
    }
  }, [popover?.blockId, popover?.mode, popover?.maskIndex, popover?.rawStart]);

  // Smoothly auto-scroll currently playing Audio Tutor block to center of viewport
  useEffect(() => {
    if (!audioTutorOn || !activeAudioBlockId) return;
    const el = blockRefs.current[activeAudioBlockId];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [audioTutorOn, activeAudioBlockId, page.pageNo]);

  const handleSavePopover = (e: React.FormEvent) => {
    e.preventDefault();
    if (!popover) return;
    const block = page.blocks.find((b) => b.id === popover.blockId);
    if (!block) return;

    if (popover.mode === 'edit-mask' && typeof popover.maskIndex === 'number') {
      const updated = updateMaskHintInText(block.text, popover.maskIndex, popover.hintDraft);
      onUpdateBlockText(block.id, updated);
      setPopover(null);
      return;
    }

    if (
      popover.mode === 'create-mask' &&
      typeof popover.rawStart === 'number' &&
      typeof popover.rawEnd === 'number'
    ) {
      const updated = wrapPlainRangeAsMask(
        block.text,
        popover.rawStart,
        popover.rawEnd,
        popover.hintDraft
      );
      if (updated) {
        onUpdateBlockText(block.id, updated);
      }
      setPopover(null);
    }
  };

  const handleRemoveMask = () => {
    if (!popover || popover.mode !== 'edit-mask' || typeof popover.maskIndex !== 'number') return;
    const block = page.blocks.find((b) => b.id === popover.blockId);
    if (!block) return;
    const updated = removeMaskInText(block.text, popover.maskIndex);
    onUpdateBlockText(block.id, updated);
    setPopover(null);
  };

  // Handle drag-selecting any phrase inside a plain text span in Edit Mode
  const handlePlainSelectionUp = (block: LineWiseBlock) => {
    if (!editMode) return;
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed || selection.rangeCount === 0) return;

    const selectedStr = selection.toString().trim();
    if (selectedStr.length < 2) return;

    const range = selection.getRangeAt(0);
    const findTokenSpan = (node: Node | null): HTMLElement | null => {
      let curr: Node | null = node;
      while (curr) {
        if (
          curr instanceof HTMLElement &&
          curr.dataset.lwBlockId === block.id &&
          curr.dataset.rawStart !== undefined
        ) {
          return curr;
        }
        curr = curr.parentNode;
      }
      return null;
    };

    const startSpan = findTokenSpan(range.startContainer);
    const endSpan = findTokenSpan(range.endContainer);
    if (!startSpan || !endSpan) return;

    // Ensure both endpoints belong to the SAME plain segment so selection never crosses an existing mask
    if (startSpan.dataset.segStart !== endSpan.dataset.segStart) return;

    const sRawStart = Number(startSpan.dataset.rawStart);
    const sRawEnd = Number(startSpan.dataset.rawEnd);
    const eRawStart = Number(endSpan.dataset.rawStart);
    const eRawEnd = Number(endSpan.dataset.rawEnd);
    if (
      !Number.isFinite(sRawStart) ||
      !Number.isFinite(sRawEnd) ||
      !Number.isFinite(eRawStart) ||
      !Number.isFinite(eRawEnd)
    ) {
      return;
    }

    const startCharOffset =
      range.startContainer.nodeType === Node.TEXT_NODE
        ? range.startOffset
        : range.startOffset === 0
        ? 0
        : Math.max(0, sRawEnd - sRawStart);
    const endCharOffset =
      range.endContainer.nodeType === Node.TEXT_NODE
        ? range.endOffset
        : range.endOffset === 0
        ? 0
        : Math.max(0, eRawEnd - eRawStart);

    const computedStart = sRawStart + startCharOffset;
    const computedEnd = eRawStart + endCharOffset;
    let rawStart = Math.min(computedStart, computedEnd);
    let rawEnd = Math.max(computedStart, computedEnd);

    const rawSlice = block.text.slice(rawStart, rawEnd);
    const leadTrim = rawSlice.match(/^[\s,.;:!?()[\]{}"'“”‘’]+/)?.[0].length ?? 0;
    const trailTrim = rawSlice.match(/[\s,.;:!?()[\]{}"'“”‘’]+$/)?.[0].length ?? 0;
    if (rawStart + leadTrim < rawEnd - trailTrim) {
      rawStart += leadTrim;
      rawEnd -= trailTrim;
    }

    const exactSlice = block.text.slice(rawStart, rawEnd).trim();
    if (!exactSlice || exactSlice.includes('{{') || exactSlice.includes('}}')) return;

    selection.removeAllRanges();
    setPopover({
      mode: 'create-mask',
      blockId: block.id,
      rawStart,
      rawEnd,
      phrase: exactSlice,
      hintDraft: 'Recall NCERT term?',
    });
  };

  const renderedBlocks = useMemo(() => {
    return page.blocks.map((block) => ({
      block,
      segments: parseMaskedText(block.text),
    }));
  }, [page.blocks]);

  const getBlockTypographyClass = (type: LineWiseBlock['type']) => {
    switch (type) {
      case 'heading':
        return 'font-display text-[17.5px] sm:text-[19px] font-bold tracking-tight text-[#191815] dark:text-zinc-50 leading-snug pt-2';
      case 'caption':
        return 'font-serif text-[14.5px] sm:text-[15.5px] italic text-[#59564F] dark:text-zinc-400 leading-[1.8] bg-[#F8F6F1] dark:bg-zinc-900/60 border border-[#EAE7E0] dark:border-zinc-800 rounded-xl px-4 py-2.5';
      case 'list':
        return 'font-serif text-[16.5px] sm:text-[18px] text-[#1F1E1B] dark:text-zinc-100 leading-[2.0] pl-3 sm:pl-4';
      default:
        return 'font-serif text-[17px] sm:text-[18.5px] text-[#1F1E1B] dark:text-zinc-100 leading-[2.05]';
    }
  };

  const pageHeadingTitle =
    pageIndex === 0 ? `Chapter ${chapterNumber}: ${chapterTitle}` : page.topic || chapterTitle;

  return (
    <div className="space-y-5">
      {/* Page Editorial Header */}
      <div className="pb-5 border-b border-[#EFECE6] dark:border-zinc-800 space-y-3">
        <p className="text-[11px] font-bold uppercase tracking-[0.11em] text-[#15803D] dark:text-emerald-400 tabular-nums">
          Page {pageIndex + 1} of {totalPages} · NCERT Page {page.ncertPage}
        </p>

        <h2 className="text-[22px] sm:text-[28px] font-black tracking-tight text-[#191815] dark:text-zinc-50 leading-tight">
          {pageHeadingTitle}
        </h2>

        <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
          <span className="text-xs font-bold text-[#5C5952] dark:text-zinc-400 tabular-nums">
            {pageQuestionCount} {pageQuestionCount === 1 ? 'question' : 'questions'}
          </span>
          <span className="text-[#D4D0C7] dark:text-zinc-700" aria-hidden="true">
            ·
          </span>
          <button
            type="button"
            onClick={onListenPage}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border-2 border-b-[3px] text-xs font-extrabold active:translate-y-[1px] transition-all cursor-pointer whitespace-nowrap ${
              audioTutorOn
                ? 'bg-indigo-500 border-indigo-600 border-b-indigo-700 text-white'
                : 'bg-indigo-50 hover:bg-indigo-100 border-indigo-200 border-b-indigo-300 text-indigo-700 dark:bg-indigo-950/50 dark:border-indigo-700/70 dark:text-indigo-200'
            }`}
          >
            <PlayCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{audioTutorOn ? 'Listening Page' : 'Listen Page'}</span>
          </button>

          {editMode && (
            <span className="text-xs text-[#92400E] dark:text-amber-300 bg-[#FEF3C7]/75 dark:bg-amber-950/40 border border-[#F3C969] dark:border-amber-800/60 px-2.5 py-0.5 rounded-lg">
              Tap a word or drag-select a phrase to mask · Tap any hint chip to edit
            </span>
          )}
        </div>
      </div>

      {/* Warm Beige Topic Outline Box (Chapter syllabus on Page 1, or current section banner) */}
      {pageIndex === 0 && chapterTopicsOutline.length > 0 && (
        <div className="rounded-xl bg-[#F7F5F0] dark:bg-zinc-900/75 border border-[#E8E5DE] dark:border-zinc-800 px-4 py-3 text-[13.5px] text-[#4A4740] dark:text-zinc-300 leading-relaxed font-sans">
          {chapterTopicsOutline.join('  •  ')}
        </div>
      )}

      {/* NCERT Prose Blocks */}
      <div className="space-y-4">
        {renderedBlocks.map(({ block, segments }) => {
          const isActiveAudio = audioTutorOn && activeAudioBlockId === block.id;
          const isPopoverOnThisBlock = popover?.blockId === block.id;
          const isHinglishOpen = expandedHinglishBlockId === block.id;

          return (
            <div
              key={block.id}
              ref={(node) => {
                blockRefs.current[block.id] = node;
              }}
              onClick={() => {
                if (audioTutorOn && !editMode) {
                  onSelectAudioBlock(block.id);
                }
              }}
              className={`group relative rounded-xl transition-colors duration-200 ${
                isActiveAudio
                  ? 'bg-[#FEF9C3]/80 dark:bg-amber-900/25 ring-1 ring-[#F3C969] dark:ring-amber-700/60 px-3.5 py-3 -mx-3.5'
                  : audioTutorOn
                  ? 'hover:bg-[#F7F5F0] dark:hover:bg-zinc-800/40 px-3 py-2 -mx-3 cursor-pointer'
                  : 'py-0.5'
              }`}
            >
              {/* Active Audio Status Line */}
              {isActiveAudio && (
                <div className="mb-2 flex items-center justify-between gap-2 text-xs font-sans">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#92400E] dark:text-amber-200">
                    <Volume2 className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {activeAudioPhase === 'en' ? 'Reading EN' : 'Explaining Hinglish'}
                      {!isAudioPlaying ? ' (Paused)' : ''}
                    </span>
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-[#92400E]/75 dark:text-amber-300/80">
                    {block.id}
                  </span>
                </div>
              )}

              {/* Block Prose + Warm Amber Question-Hint Chips */}
              <div
                className={getBlockTypographyClass(block.type)}
                onMouseUp={() => handlePlainSelectionUp(block)}
                onTouchEnd={() => handlePlainSelectionUp(block)}
              >
                {segments.map((seg, segIdx) => {
                  if (seg.kind === 'mask') {
                    const maskKey = makeMaskKey(block.id, seg.maskIndex);
                    const isRevealed = revealedSet.has(maskKey);

                    return (
                      <button
                        key={`${block.id}-m-${seg.maskIndex}`}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (editMode) {
                            setPopover({
                              mode: 'edit-mask',
                              blockId: block.id,
                              maskIndex: seg.maskIndex,
                              phrase: seg.answer,
                              hintDraft: seg.hint,
                            });
                          } else {
                            onToggleMask(maskKey);
                          }
                        }}
                        title={
                          editMode
                            ? 'Click to edit hint or remove mask'
                            : isRevealed
                            ? 'Tap to hide answer'
                            : 'Tap to reveal NCERT answer'
                        }
                        className={`inline align-baseline mx-0.5 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                          editMode
                            ? 'px-2 py-0.5 rounded-xl border-2 border-dashed border-amber-500 bg-amber-50 dark:bg-amber-950/45 text-[#191815] dark:text-amber-100 hover:bg-amber-100 font-sans text-[14px]'
                            : isRevealed
                            ? 'px-2 py-0.5 rounded-xl border-2 border-b-[3px] border-emerald-400 dark:border-emerald-700/70 border-b-emerald-500 dark:border-b-emerald-800 bg-emerald-100 dark:bg-emerald-950/45 text-emerald-900 dark:text-emerald-200 font-serif font-bold hover:bg-emerald-200/80'
                            : 'px-2 py-[3px] rounded-xl border-2 border-b-[3px] border-amber-300 dark:border-amber-700/75 border-b-amber-400 dark:border-b-amber-800 bg-amber-100/90 dark:bg-amber-950/55 text-amber-900 dark:text-amber-200 hover:bg-amber-200/90 dark:hover:bg-amber-900/60 font-sans text-[13.5px] sm:text-[14px] font-bold leading-snug'
                        }`}
                      >
                        {editMode ? (
                          <span className="inline-flex items-baseline gap-1.5 flex-wrap">
                            <span className="font-semibold underline decoration-amber-500 decoration-dotted underline-offset-4">
                              {seg.answer}
                            </span>
                            <span className="text-[11.5px] font-normal text-[#92400E] dark:text-amber-300">
                              (? {seg.hint})
                            </span>
                          </span>
                        ) : isRevealed ? (
                          <span>{seg.answer}</span>
                        ) : hintsEnabled ? (
                          <span className="inline-flex items-center gap-1.5 align-baseline">
                            <span
                              className="inline-flex items-center justify-center w-[17px] h-[17px] rounded-full bg-[#B45309] dark:bg-amber-500 text-white dark:text-zinc-950 text-[10.5px] font-bold leading-none shrink-0 translate-y-[0.5px]"
                              aria-hidden="true"
                            >
                              ?
                            </span>
                            <span className="text-left">{seg.hint}</span>
                          </span>
                        ) : (
                          <span
                            className="inline-flex items-center gap-1.5 align-baseline"
                            aria-label="Hidden NCERT term"
                          >
                            <span
                              className="inline-flex items-center justify-center w-[17px] h-[17px] rounded-full bg-[#B45309] dark:bg-amber-500 text-white dark:text-zinc-950 text-[10.5px] font-bold leading-none shrink-0"
                              aria-hidden="true"
                            >
                              ?
                            </span>
                            <span className="font-mono text-xs tracking-[0.2em] text-[#92400E] dark:text-amber-300 px-1 select-none">
                              ••••••
                            </span>
                          </span>
                        )}
                      </button>
                    );
                  }

                  // Plain text segment
                  if (!editMode) {
                    return <React.Fragment key={`${block.id}-p-${segIdx}`}>{seg.text}</React.Fragment>;
                  }

                  // In Edit Mode: tokenize words so user can either tap a single word OR drag-select a phrase
                  const tokens = tokenizePlainSegment(seg.text, seg.rawStart);
                  return (
                    <React.Fragment key={`${block.id}-pe-${segIdx}`}>
                      {tokens.map((tok, tIdx) => {
                        if (!tok.isWord) {
                          return (
                            <span
                              key={`${segIdx}-ws-${tIdx}`}
                              data-lw-block-id={block.id}
                              data-seg-start={seg.rawStart}
                              data-raw-start={tok.rawStart}
                              data-raw-end={tok.rawEnd}
                            >
                              {tok.text}
                            </span>
                          );
                        }
                        return (
                          <span
                            key={`${segIdx}-w-${tIdx}`}
                            data-lw-block-id={block.id}
                            data-seg-start={seg.rawStart}
                            data-raw-start={tok.rawStart}
                            data-raw-end={tok.rawEnd}
                            onClick={(e) => {
                              // Only trigger single-word tap if user didn't drag-select a multi-word phrase
                              const sel = window.getSelection();
                              if (sel && !sel.isCollapsed && sel.toString().trim().length > 1) {
                                return;
                              }
                              e.stopPropagation();
                              const leadTrim = tok.text.match(/^[^A-Za-z0-9]+/)?.[0].length ?? 0;
                              const trailTrim = tok.text.match(/[^A-Za-z0-9]+$/)?.[0].length ?? 0;
                              const hasInnerWord = tok.rawStart + leadTrim < tok.rawEnd - trailTrim;
                              const trimmedStart = hasInnerWord ? tok.rawStart + leadTrim : tok.rawStart;
                              const trimmedEnd = hasInnerWord ? tok.rawEnd - trailTrim : tok.rawEnd;
                              const cleanPhrase = hasInnerWord
                                ? tok.text.slice(leadTrim, tok.text.length - trailTrim)
                                : tok.text;
                              setPopover({
                                mode: 'create-mask',
                                blockId: block.id,
                                rawStart: trimmedStart,
                                rawEnd: trimmedEnd,
                                phrase: cleanPhrase,
                                hintDraft: 'Recall NCERT term?',
                              });
                            }}
                            className="rounded px-0.5 -mx-0.5 hover:bg-[#FEF3C7] dark:hover:bg-amber-900/40 cursor-pointer transition-colors"
                          >
                            {tok.text}
                          </span>
                        );
                      })}
                    </React.Fragment>
                  );
                })}
              </div>

              {/* Unobtrusive Teacher Hinglish Note & Listen-from-here (hover/tap clean reveal) */}
              {!editMode && block.hinglishExplain && (
                <div className="mt-1.5 flex items-center justify-between gap-2 font-sans">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setExpandedHinglishBlockId((prev) =>
                        prev === block.id ? null : block.id
                      );
                    }}
                    className={`inline-flex items-center gap-1 text-[11.5px] transition-opacity cursor-pointer ${
                      isHinglishOpen
                        ? 'text-[#15803D] dark:text-emerald-400 font-medium opacity-100'
                        : 'text-[#8C877C] hover:text-[#2C2A26] dark:text-zinc-500 dark:hover:text-zinc-300 opacity-75 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100'
                    }`}
                  >
                    {isHinglishOpen ? (
                      <EyeOff className="w-3 h-3" />
                    ) : (
                      <Eye className="w-3 h-3" />
                    )}
                    <span>{isHinglishOpen ? 'Hide Hinglish note' : 'Hinglish note'}</span>
                  </button>

                  {!audioTutorOn && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectAudioBlock(block.id);
                      }}
                      className="opacity-75 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 inline-flex items-center gap-1 text-[11.5px] text-[#4338CA]/80 hover:text-[#3730A3] dark:text-indigo-400/80 dark:hover:text-indigo-300 transition-opacity cursor-pointer"
                      title="Play Audio Tutor from this line"
                    >
                      <Volume2 className="w-3 h-3" />
                      <span>Listen from here</span>
                    </button>
                  )}
                </div>
              )}

              {isHinglishOpen && block.hinglishExplain && (
                <div className="mt-2 rounded-xl bg-[#F7F5F0] dark:bg-zinc-900/75 border border-[#E8E5DE] dark:border-zinc-800 px-3.5 py-2.5 text-[13.5px] font-sans text-[#3F3D38] dark:text-zinc-300 leading-relaxed">
                  <span className="font-semibold text-[#191815] dark:text-zinc-100 mr-1.5">
                    Teacher Note:
                  </span>
                  {block.hinglishExplain}
                </div>
              )}

              {/* Anchored Edit Mode Popover */}
              {isPopoverOnThisBlock && popover && (
                <form
                  onSubmit={handleSavePopover}
                  onClick={(e) => e.stopPropagation()}
                  className="mt-3 rounded-xl border border-stone-300 dark:border-zinc-700 bg-white dark:bg-[#1C1D24] shadow-[0_12px_32px_rgba(0,0,0,0.10)] p-3.5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-stone-500 dark:text-zinc-400 flex items-center gap-1.5">
                        {popover.mode === 'edit-mask' ? (
                          <>
                            <Pencil className="w-3 h-3" /> Edit Tap-to-Reveal Mask
                          </>
                        ) : (
                          <>
                            <Plus className="w-3 h-3" /> Create Custom Mask
                          </>
                        )}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-stone-900 dark:text-zinc-100 break-words">
                        “{popover.phrase}”
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPopover(null)}
                      className="p-1 rounded-md text-stone-400 hover:text-stone-700 dark:hover:text-zinc-200 cursor-pointer"
                      aria-label="Close editor"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-600 dark:text-zinc-300 mb-1">
                      Active-recall question hint (ends with ?)
                    </label>
                    <input
                      ref={hintInputRef}
                      type="text"
                      value={popover.hintDraft}
                      onChange={(e) =>
                        setPopover((prev) =>
                          prev ? { ...prev, hintDraft: e.target.value } : null
                        )
                      }
                      placeholder="e.g. Who proposed Binomial nomenclature?"
                      className="w-full px-3 py-2 text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-900 text-stone-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-stone-900 dark:focus:ring-zinc-300"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    {popover.mode === 'edit-mask' ? (
                      <button
                        type="button"
                        onClick={handleRemoveMask}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 hover:bg-rose-100 dark:hover:bg-rose-900/50 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove Mask</span>
                      </button>
                    ) : (
                      <span className="text-[11px] text-stone-400 dark:text-zinc-500">
                        Auto-saves immediately
                      </span>
                    )}

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setPopover(null)}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-stone-900 hover:bg-stone-800 dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-900 transition-colors cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>{popover.mode === 'edit-mask' ? 'Save Hint' : 'Add Mask'}</span>
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

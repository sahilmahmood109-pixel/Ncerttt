import React, { useEffect, useMemo, useRef, useState } from 'react';
import { User } from 'firebase/auth';
import {
  AlertCircle,
  BookOpen,
  Check,
  CheckCircle2,
  Cloud,
  FileText,
  HardDrive,
  Loader2,
  RefreshCw,
  Square,
  Upload,
  X,
} from 'lucide-react';
import {
  ATTACHED_NCERT_PDFS,
  AttachedNcertPdf,
  ExtractionFileJob,
  LineWiseChapter,
  LineWiseSubject,
} from '../types/linewise';
import {
  buildChapterId,
  extractPdfToLineWiseChapter,
  inferChapterMetaFromFilename,
} from '../utils/linewisePdfChunker';
import { saveLineWiseChapter } from '../utils/linewiseStorage';

interface LineWiseUploadPanelProps {
  existingChapters: LineWiseChapter[];
  authUser: User | null;
  isAdmin: boolean;
  onChapterSaved: (chapter: LineWiseChapter) => void;
  onOpenChapter: (chapterId: string) => void;
  onNotify?: (message: string) => void;
  onExtractionBusyChange?: (busy: boolean) => void;
  onRecordApiUsage?: (usage: {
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
  }) => void;
}

const SUBJECT_OPTIONS: LineWiseSubject[] = ['Biology', 'Chemistry', 'Physics'];
const CLASS_OPTIONS: (11 | 12)[] = [11, 12];

export const LineWiseUploadPanel: React.FC<LineWiseUploadPanelProps> = ({
  existingChapters,
  authUser,
  isAdmin,
  onChapterSaved,
  onOpenChapter,
  onNotify,
  onExtractionBusyChange,
  onRecordApiUsage,
}) => {
  const [selectedClass, setSelectedClass] = useState<11 | 12>(11);
  const [selectedSubject, setSelectedSubject] = useState<LineWiseSubject>('Biology');
  const [isDragging, setIsDragging] = useState(false);
  const [selectedAttachedIds, setSelectedAttachedIds] = useState<string[]>([]);
  const [jobs, setJobs] = useState<ExtractionFileJob[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const runningRef = useRef(false);
  const jobsRef = useRef<ExtractionFileJob[]>(jobs);
  jobsRef.current = jobs;

  const existingChapterMap = useMemo(() => {
    const map = new Map<string, LineWiseChapter>();
    for (const ch of existingChapters) {
      map.set(ch.chapterId, ch);
    }
    return map;
  }, [existingChapters]);

  const missingAttachedPdfs = useMemo(
    () =>
      ATTACHED_NCERT_PDFS.filter((item) => {
        const found = existingChapterMap.get(item.chapterId);
        return !found || found.source === 'seed';
      }),
    [existingChapterMap]
  );

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const updateJob = (jobId: string, updater: (prev: ExtractionFileJob) => ExtractionFileJob) => {
    setJobs((prev) => {
      const next = prev.map((j) => (j.id === jobId ? updater(j) : j));
      jobsRef.current = next;
      return next;
    });
  };

  const runJobQueue = async (initialJobsToRun?: ExtractionFileJob[]) => {
    if (runningRef.current) return;
    runningRef.current = true;
    setIsRunning(true);
    onExtractionBusyChange?.(true);

    if (initialJobsToRun) {
      jobsRef.current = initialJobsToRun;
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    let completedCount = 0;
    let failedCount = 0;

    try {
      while (!controller.signal.aborted) {
        const currentJob = jobsRef.current.find((j) => j.status === 'queued');
        if (!currentJob) break;
        const jobId = currentJob.id;

        updateJob(jobId, (prev) => ({
          ...prev,
          status: 'splitting',
          error: undefined,
        }));

        try {
          const chapter = await extractPdfToLineWiseChapter({
            chapterId: currentJob.chapterId,
            classLevel: currentJob.classLevel,
            subject: currentJob.subject,
            chapterNumber: currentJob.chapterNumber,
            title: currentJob.title,
            file: currentJob.file,
            assetUrl: currentJob.assetUrl,
            signal: controller.signal,
            onSplitReady: (totalPages, initialChunks) => {
              updateJob(jobId, (prev) => ({
                ...prev,
                totalPages,
                chunks: initialChunks,
                status: 'extracting',
              }));
            },
            onChunkChange: (chunkIndex, patch) => {
              updateJob(jobId, (prev) => ({
                ...prev,
                chunks: prev.chunks.map((c) =>
                  c.chunkIndex === chunkIndex ? { ...c, ...patch } : c
                ),
              }));
            },
            onUsage: (usage) => {
              onRecordApiUsage?.(usage);
            },
          });

          if (controller.signal.aborted) {
            updateJob(jobId, (prev) => ({ ...prev, status: 'cancelled' }));
            break;
          }

          updateJob(jobId, (prev) => ({ ...prev, status: 'saving' }));

          const saveResult = await saveLineWiseChapter(chapter, {
            uid: authUser?.uid,
            isAdmin,
          });

          const savedChapter: LineWiseChapter = {
            ...chapter,
            source: saveResult.savedCloud ? 'cloud' : 'local',
          };

          updateJob(jobId, (prev) => ({
            ...prev,
            title: savedChapter.title,
            status: 'done',
            completedChapter: savedChapter,
            error: undefined,
          }));

          onChapterSaved(savedChapter);
          completedCount += 1;
        } catch (err) {
          if (err instanceof DOMException && err.name === 'AbortError') {
            updateJob(jobId, (prev) => ({ ...prev, status: 'cancelled' }));
            break;
          }
          const message =
            err instanceof Error ? err.message : 'PDF extraction failed unexpectedly.';
          updateJob(jobId, (prev) => ({
            ...prev,
            status: 'error',
            error: message,
          }));
          failedCount += 1;
        }
      }

      if (controller.signal.aborted) {
        setJobs((prev) => {
          const next = prev.map((j) =>
            j.status === 'queued' ? { ...j, status: 'cancelled' as const } : j
          );
          jobsRef.current = next;
          return next;
        });
      }
    } finally {
      runningRef.current = false;
      abortControllerRef.current = null;
      setIsRunning(false);
      onExtractionBusyChange?.(false);

      if (completedCount > 0 && failedCount === 0) {
        onNotify?.(
          `Extracted and saved ${completedCount} NCERT chapter${completedCount > 1 ? 's' : ''}.`
        );
      } else if (completedCount > 0 && failedCount > 0) {
        onNotify?.(`Saved ${completedCount} chapter(s); ${failedCount} failed (click Retry).`);
      } else if (failedCount > 0) {
        onNotify?.(`Extraction failed for ${failedCount} PDF(s). Check error details to retry.`);
      }
    }
  };

  const enqueueFiles = (fileList: FileList | File[]) => {
    const pdfFiles = Array.from(fileList).filter(
      (f) => f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf')
    );
    if (pdfFiles.length === 0) {
      onNotify?.('Please select one or more valid PDF files.');
      return;
    }

    const newJobs: ExtractionFileJob[] = pdfFiles.map((file, idx) => {
      const inferred = inferChapterMetaFromFilename(file.name, idx + 1);
      const cls = inferred.classLevel ?? selectedClass;
      const subj = inferred.subject ?? selectedSubject;
      const chNum = inferred.chapterNumber;
      const chapterId = buildChapterId(subj, cls, chNum);

      return {
        id: `file-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
        chapterId,
        fileName: file.name,
        classLevel: cls,
        subject: subj,
        chapterNumber: chNum,
        title: inferred.title,
        totalPages: 0,
        status: 'queued',
        chunks: [],
        file,
      };
    });

    const combined = [...newJobs, ...jobsRef.current];
    setJobs(combined);
    jobsRef.current = combined;

    if (!runningRef.current) {
      void runJobQueue(combined);
    }
  };

  const enqueueAttachedPdfs = (items: AttachedNcertPdf[]) => {
    if (items.length === 0) return;
    const newJobs: ExtractionFileJob[] = items.map((item, idx) => ({
      id: `attached-${item.chapterId}-${Date.now()}-${idx}`,
      chapterId: item.chapterId,
      fileName: item.fileName,
      classLevel: item.classLevel,
      subject: item.subject,
      chapterNumber: item.chapterNumber,
      title: item.title,
      totalPages: item.approxPages,
      status: 'queued',
      chunks: [],
      assetUrl: item.assetUrl,
    }));

    const combined = [...newJobs, ...jobsRef.current];
    setJobs(combined);
    jobsRef.current = combined;
    setSelectedAttachedIds([]);

    if (!runningRef.current) {
      void runJobQueue(combined);
    }
  };

  const handleCancelBatch = () => {
    abortControllerRef.current?.abort();
    setJobs((prev) => {
      const next = prev.map((j) =>
        j.status === 'queued' || j.status === 'splitting' || j.status === 'extracting'
          ? { ...j, status: 'cancelled' as const }
          : j
      );
      jobsRef.current = next;
      return next;
    });
    onNotify?.('Stopped remaining PDF extractions.');
  };

  const handleRetryJob = (jobId: string) => {
    const updated = jobsRef.current.map((j) =>
      j.id === jobId
        ? {
            ...j,
            status: 'queued' as const,
            error: undefined,
            chunks: j.chunks.map((c) => ({ ...c, status: 'pending' as const, error: undefined })),
          }
        : j
    );
    setJobs(updated);
    jobsRef.current = updated;
    if (!runningRef.current) {
      void runJobQueue(updated);
    }
  };

  const handleRetryAllFailed = () => {
    const updated = jobsRef.current.map((j) =>
      j.status === 'error' || j.status === 'cancelled'
        ? {
            ...j,
            status: 'queued' as const,
            error: undefined,
            chunks: [],
          }
        : j
    );
    setJobs(updated);
    jobsRef.current = updated;
    if (!runningRef.current) {
      void runJobQueue(updated);
    }
  };

  const handleClearFinishedJobs = () => {
    setJobs((prev) => {
      const next = prev.filter((j) => j.status !== 'done' && j.status !== 'cancelled');
      jobsRef.current = next;
      return next;
    });
  };

  const toggleAttachedSelection = (chapterId: string) => {
    setSelectedAttachedIds((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleSelectAllMissing = () => {
    setSelectedAttachedIds(missingAttachedPdfs.map((p) => p.chapterId));
  };

  const handleExtractSelectedAttached = () => {
    const selected = ATTACHED_NCERT_PDFS.filter((p) =>
      selectedAttachedIds.includes(p.chapterId)
    );
    enqueueAttachedPdfs(selected);
  };

  const failedCount = jobs.filter((j) => j.status === 'error' || j.status === 'cancelled').length;
  const doneCount = jobs.filter((j) => j.status === 'done').length;

  return (
    <div className="space-y-6">
      {/* Editorial Header + Storage Destination Note */}
      <div className="rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#16171E] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-emerald-600 dark:text-emerald-400">
              Bulk NCERT PDF Pipeline
            </p>
            <h2 className="mt-1 text-xl font-black tracking-tight text-stone-900 dark:text-zinc-50">
              Upload &amp; Auto-Extract NCERT Chapters
            </h2>
            <p className="mt-1 text-sm text-stone-500 dark:text-zinc-400 max-w-2xl">
              Each PDF is automatically split into 4-page chunks in your browser, extracted page-by-page without skipping lines, wrapped with NEET active-recall masks, and annotated with Hinglish teacher notes.
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 dark:border-zinc-800 bg-stone-50 dark:bg-zinc-900 text-xs text-stone-600 dark:text-zinc-300 shrink-0">
            {isAdmin && authUser ? (
              <>
                <Cloud className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Saves to Cloud + Local</span>
              </>
            ) : (
              <>
                <HardDrive className="w-3.5 h-3.5 text-stone-500 dark:text-zinc-400" />
                <span>Saves to Device Library</span>
              </>
            )}
          </div>
        </div>

        {/* Class & Subject Selectors */}
        <div className="flex flex-wrap items-center gap-4 pt-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-stone-500 dark:text-zinc-400">Class</span>
            <div className="inline-flex p-0.5 rounded-lg bg-stone-100 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800">
              {CLASS_OPTIONS.map((cls) => (
                <button
                  key={cls}
                  type="button"
                  onClick={() => setSelectedClass(cls)}
                  className={`px-3 py-1 rounded-md text-xs font-mono font-medium transition-colors cursor-pointer ${
                    selectedClass === cls
                      ? 'bg-white dark:bg-zinc-800 text-stone-900 dark:text-zinc-100 shadow-2xs'
                      : 'text-stone-500 dark:text-zinc-400 hover:text-stone-800 dark:hover:text-zinc-200'
                  }`}
                >
                  Class {cls}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-stone-500 dark:text-zinc-400">Subject</span>
            <div className="inline-flex p-0.5 rounded-lg bg-stone-100 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800">
              {SUBJECT_OPTIONS.map((subj) => (
                <button
                  key={subj}
                  type="button"
                  onClick={() => setSelectedSubject(subj)}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    selectedSubject === subj
                      ? 'bg-white dark:bg-zinc-800 text-stone-900 dark:text-zinc-100 shadow-2xs'
                      : 'text-stone-500 dark:text-zinc-400 hover:text-stone-800 dark:hover:text-zinc-200'
                  }`}
                >
                  {subj}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Drag & Drop Multi-PDF Zone */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            if (e.dataTransfer.files?.length) {
              enqueueFiles(e.dataTransfer.files);
            }
          }}
          onClick={() => fileInputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          className={`rounded-xl border-2 border-dashed p-6 sm:p-8 text-center transition-colors cursor-pointer ${
            isDragging
              ? 'border-stone-900 dark:border-zinc-200 bg-stone-100/80 dark:bg-zinc-800/60'
              : 'border-stone-300 dark:border-zinc-700 bg-[#FAF9F6] dark:bg-[#111216] hover:border-stone-400 dark:hover:border-zinc-600'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,application/pdf"
            multiple
            className="hidden"
            onChange={(e) => {
              if (e.target.files?.length) {
                enqueueFiles(e.target.files);
                e.target.value = '';
              }
            }}
          />
          <div className="mx-auto w-10 h-10 rounded-full border border-stone-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 flex items-center justify-center text-stone-700 dark:text-zinc-200">
            <Upload className="w-4 h-4" />
          </div>
          <p className="mt-3 text-sm font-semibold text-stone-900 dark:text-zinc-100">
            Drop one or multiple NCERT PDFs here, or click to browse
          </p>
          <p className="mt-1 text-xs text-stone-500 dark:text-zinc-400">
            Supports official NCERT filenames (e.g. kebo101.pdf, lebo108.pdf, kech102.pdf) · Auto-splits into 4-page chunks
          </p>
        </div>
      </div>

      {/* Live Extraction Queue */}
      {jobs.length > 0 && (
        <div className="rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#16171E] p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-stone-900 dark:text-zinc-100">
                Extraction Queue{' '}
                <span className="font-mono tabular-nums text-stone-500 dark:text-zinc-400 font-normal">
                  ({doneCount}/{jobs.length} done)
                </span>
              </h3>
              <p className="text-xs text-stone-500 dark:text-zinc-400">
                Processing sequentially so every 4-page chunk stays accurate and complete.
              </p>
            </div>

            <div className="flex items-center gap-2">
              {isRunning && (
                <button
                  type="button"
                  onClick={handleCancelBatch}
                  className="h-8 px-3 rounded-lg border border-rose-200 dark:border-rose-800/60 bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 text-xs font-medium inline-flex items-center gap-1.5 hover:bg-rose-100 dark:hover:bg-rose-900/40 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Square className="w-3 h-3 fill-current" />
                  <span>Stop Batch</span>
                </button>
              )}
              {!isRunning && failedCount > 0 && (
                <button
                  type="button"
                  onClick={handleRetryAllFailed}
                  className="h-8 px-3 rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-800 dark:text-zinc-200 text-xs font-medium inline-flex items-center gap-1.5 hover:bg-stone-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Retry Failed ({failedCount})</span>
                </button>
              )}
              {!isRunning && doneCount > 0 && (
                <button
                  type="button"
                  onClick={handleClearFinishedJobs}
                  className="h-8 px-2.5 rounded-lg text-xs text-stone-500 hover:text-stone-900 dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Clear Completed
                </button>
              )}
            </div>
          </div>

          <div className="space-y-3">
            {jobs.map((job) => {
              const totalChunks = job.chunks.length;
              const doneChunks = job.chunks.filter((c) => c.status === 'done').length;
              const pct =
                job.status === 'done'
                  ? 100
                  : totalChunks > 0
                  ? Math.round((doneChunks / totalChunks) * 100)
                  : job.status === 'splitting'
                  ? 8
                  : 0;

              return (
                <div
                  key={job.id}
                  className="rounded-xl border border-stone-200/90 dark:border-zinc-800 bg-[#FAF9F6] dark:bg-[#111216] p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-mono tabular-nums px-1.5 py-0.5 rounded bg-stone-200/80 dark:bg-zinc-800 text-stone-700 dark:text-zinc-300">
                          {job.subject} · Cl.{job.classLevel} · Ch.{job.chapterNumber}
                        </span>
                        <p className="text-sm font-semibold text-stone-900 dark:text-zinc-100 truncate">
                          {job.title}
                        </p>
                      </div>
                      <p className="mt-0.5 text-xs text-stone-500 dark:text-zinc-400 font-mono truncate">
                        {job.fileName}
                        {job.totalPages > 0 ? ` · ${job.totalPages} pages` : ''}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {job.status === 'done' && (
                        <button
                          type="button"
                          onClick={() => onOpenChapter(job.chapterId)}
                          className="h-8 px-3 rounded-lg bg-stone-900 hover:bg-stone-800 dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-900 text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Open Chapter</span>
                        </button>
                      )}
                      {(job.status === 'error' || job.status === 'cancelled') && !isRunning && (
                        <button
                          type="button"
                          onClick={() => handleRetryJob(job.id)}
                          className="h-8 px-2.5 rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-800 dark:text-zinc-200 text-xs font-medium inline-flex items-center gap-1 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
                        >
                          <RefreshCw className="w-3 h-3" />
                          <span>Retry</span>
                        </button>
                      )}
                      <span
                        className={`text-xs font-medium inline-flex items-center gap-1 px-2 py-1 rounded-md ${
                          job.status === 'done'
                            ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
                            : job.status === 'error'
                            ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300'
                            : job.status === 'extracting' ||
                              job.status === 'splitting' ||
                              job.status === 'saving'
                            ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
                            : 'bg-stone-200/70 dark:bg-zinc-800 text-stone-600 dark:text-zinc-400'
                        }`}
                      >
                        {(job.status === 'splitting' ||
                          job.status === 'extracting' ||
                          job.status === 'saving') && (
                          <Loader2 className="w-3 h-3 animate-spin" />
                        )}
                        {job.status === 'done' && <CheckCircle2 className="w-3 h-3" />}
                        {job.status === 'error' && <AlertCircle className="w-3 h-3" />}
                        <span className="capitalize">
                          {job.status === 'extracting'
                            ? `Extracting ${pct}%`
                            : job.status === 'splitting'
                            ? 'Splitting PDF'
                            : job.status === 'saving'
                            ? 'Saving'
                            : job.status}
                        </span>
                      </span>
                    </div>
                  </div>

                  {/* File Progress Bar */}
                  <div className="h-2.5 w-full rounded-full bg-stone-200 dark:bg-zinc-800 overflow-hidden p-0.5">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        job.status === 'error'
                          ? 'bg-rose-500'
                          : job.status === 'done'
                          ? 'bg-emerald-500'
                          : 'bg-emerald-500'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  {/* Per-4-Page Chunk Badges */}
                  {job.chunks.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {job.chunks.map((chunk) => (
                        <span
                          key={chunk.chunkIndex}
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[11px] font-mono tabular-nums ${
                            chunk.status === 'done'
                              ? 'border-emerald-200 dark:border-emerald-800/60 bg-emerald-50 dark:bg-emerald-950/35 text-emerald-800 dark:text-emerald-300'
                              : chunk.status === 'processing'
                              ? 'border-amber-300 dark:border-amber-700/70 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200'
                              : chunk.status === 'error'
                              ? 'border-rose-200 dark:border-rose-800/60 bg-rose-50 dark:bg-rose-950/35 text-rose-700 dark:text-rose-300'
                              : 'border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-stone-500 dark:text-zinc-400'
                          }`}
                        >
                          {chunk.status === 'processing' && (
                            <Loader2 className="w-2.5 h-2.5 animate-spin" />
                          )}
                          {chunk.status === 'done' && <Check className="w-2.5 h-2.5" />}
                          {chunk.status === 'error' && <X className="w-2.5 h-2.5" />}
                          <span>
                            P.{chunk.startPage}–{chunk.endPage}
                          </span>
                        </span>
                      ))}
                    </div>
                  )}

                  {job.error && (
                    <p className="text-xs text-rose-700 dark:text-rose-300">{job.error}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Pre-attached Class 11 Biology NCERT PDFs (All 19 Chapters Ready for 1-Click Bulk Extraction) */}
      <div className="rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#16171E] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-emerald-600 dark:text-emerald-400">
              Attached NCERT Bundle
            </p>
            <h3 className="mt-0.5 text-base font-black text-stone-900 dark:text-zinc-100">
              Class 11 Biology PDFs{' '}
              <span className="font-mono tabular-nums text-xs font-normal text-stone-500 dark:text-zinc-400">
                ({ATTACHED_NCERT_PDFS.length} chapters attached)
              </span>
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleSelectAllMissing}
              disabled={missingAttachedPdfs.length === 0}
              className="h-8 px-3 rounded-lg border border-stone-200 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-900 text-xs font-medium text-stone-700 dark:text-zinc-200 hover:bg-stone-100 dark:hover:bg-zinc-800 disabled:opacity-40 transition-colors cursor-pointer whitespace-nowrap"
            >
              Select Missing ({missingAttachedPdfs.length})
            </button>
            {selectedAttachedIds.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedAttachedIds([])}
                className="h-8 px-2.5 rounded-lg text-xs text-stone-500 hover:text-stone-900 dark:text-zinc-400 dark:hover:text-zinc-200 cursor-pointer"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={handleExtractSelectedAttached}
              disabled={selectedAttachedIds.length === 0}
              className="h-8 px-3.5 rounded-lg bg-stone-900 hover:bg-stone-800 dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-900 text-xs font-semibold disabled:opacity-40 transition-colors cursor-pointer whitespace-nowrap"
            >
              Extract Selected ({selectedAttachedIds.length})
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {ATTACHED_NCERT_PDFS.map((pdf) => {
            const existing = existingChapterMap.get(pdf.chapterId);
            const isSelected = selectedAttachedIds.includes(pdf.chapterId);
            const isJobActive = jobs.some(
              (j) =>
                j.chapterId === pdf.chapterId &&
                (j.status === 'queued' ||
                  j.status === 'splitting' ||
                  j.status === 'extracting' ||
                  j.status === 'saving')
            );

            return (
              <div
                key={pdf.chapterId}
                className={`rounded-xl border px-3.5 py-3 flex items-center justify-between gap-3 transition-colors ${
                  isSelected
                    ? 'border-stone-900 dark:border-zinc-300 bg-stone-50 dark:bg-zinc-900/80'
                    : 'border-stone-200/90 dark:border-zinc-800 bg-[#FAF9F6]/70 dark:bg-[#111216]/70'
                }`}
              >
                <label className="flex items-start gap-2.5 min-w-0 flex-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => toggleAttachedSelection(pdf.chapterId)}
                    className="mt-1 rounded border-stone-300 dark:border-zinc-600 text-stone-900 focus:ring-stone-900 cursor-pointer"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[11px] tabular-nums text-stone-500 dark:text-zinc-400">
                        Ch.{String(pdf.chapterNumber).padStart(2, '0')}
                      </span>
                      <p className="text-sm font-medium text-stone-900 dark:text-zinc-100 truncate">
                        {pdf.title}
                      </p>
                    </div>
                    <p className="text-[11px] text-stone-500 dark:text-zinc-400 font-mono flex items-center gap-1.5 mt-0.5">
                      <FileText className="w-3 h-3 shrink-0" />
                      <span className="truncate">{pdf.fileName}</span>
                      <span>·</span>
                      <span className="tabular-nums">~{pdf.approxPages}p</span>
                    </p>
                  </div>
                </label>

                <div className="flex items-center gap-1.5 shrink-0">
                  {existing ? (
                    <>
                      <button
                        type="button"
                        onClick={() => onOpenChapter(pdf.chapterId)}
                        className="h-7 px-2.5 rounded-md border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50 dark:bg-emerald-950/35 text-emerald-800 dark:text-emerald-300 text-[11px] font-medium hover:bg-emerald-100 dark:hover:bg-emerald-900/45 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {existing.source === 'seed' ? 'Starter Ready' : 'Read'}
                      </button>
                      <button
                        type="button"
                        onClick={() => enqueueAttachedPdfs([pdf])}
                        disabled={isJobActive}
                        title="Re-extract directly from attached PDF"
                        className="h-7 px-2 rounded-md border border-stone-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-[11px] text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800 disabled:opacity-40 cursor-pointer"
                      >
                        {isJobActive ? <Loader2 className="w-3 h-3 animate-spin" /> : 'Re-run'}
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => enqueueAttachedPdfs([pdf])}
                      disabled={isJobActive}
                      className="h-7 px-2.5 rounded-md bg-stone-900 hover:bg-stone-800 dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-900 text-[11px] font-medium inline-flex items-center gap-1 disabled:opacity-40 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {isJobActive ? (
                        <>
                          <Loader2 className="w-3 h-3 animate-spin" />
                          <span>Running</span>
                        </>
                      ) : (
                        <span>Extract</span>
                      )}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

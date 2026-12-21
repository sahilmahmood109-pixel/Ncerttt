import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { User } from 'firebase/auth';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Circle,
  Download,
  Eye,
  FileText,
  FileUp,
  Loader2,
  Search,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  PCB_SUBJECT_LABELS,
  PcbSubject,
  SHORT_NOTE_CHAPTERS,
} from '../data/shortNotes';
import { ClassLevel, SectionType } from '../types/ncert';
import {
  ShortNotePdfMeta,
  deleteShortNotePdfFromCloud,
  formatPdfFileSize,
  formatShortNotePdfError,
  loadCachedShortNotePdfsMeta,
  mergeWithBuiltInShortNotePdfs,
  resolveShortNotePdfBlob,
  subscribeToShortNotePdfs,
  triggerShortNotePdfDownload,
  uploadShortNotePdfToCloud,
} from '../utils/shortNotePdfs';
import { DirectPdfViewer } from './DirectPdfViewer';
import { MOTION_EASE } from './MotionPrimitives';
import { useBackButtonLayer } from '../utils/backNavigation';
import { resolveSubjectPalette } from '../config/subjectTheme';
import { ReadingFocusBar } from './ReadingFocusBar';

interface ShortNotesViewProps {
  isAdmin?: boolean;
  authUser?: User | null;
  initialSearchQuery?: string;
  onClearInitialSearchQuery?: () => void;
  onStartChapter: (
    chapterId: string,
    mode: 'study' | 'test',
    section?: SectionType | 'all',
    options?: { startFromBeginning?: boolean; resumeQuestionId?: string }
  ) => void;
  onNotify?: (message: string) => void;
}

const REVISED_STORAGE_KEY = 'knowyourncert_short_notes_revised_v2';

function loadRevisedNoteIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(REVISED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const ShortNotesView: React.FC<ShortNotesViewProps> = React.memo(
  ({
    isAdmin = false,
    authUser = null,
    initialSearchQuery = '',
    onClearInitialSearchQuery,
    onStartChapter,
    onNotify,
  }) => {
    const [uploadedPdfs, setUploadedPdfs] = useState<ShortNotePdfMeta[]>(() =>
      mergeWithBuiltInShortNotePdfs(loadCachedShortNotePdfsMeta())
    );
    const [subjectFilter, setSubjectFilter] = useState<'all' | PcbSubject>('all');
    const [classFilter, setClassFilter] = useState<'all' | ClassLevel>('all');
    const [query, setQuery] = useState(initialSearchQuery);
    const [revisedIds, setRevisedIds] = useState<string[]>(() =>
      loadRevisedNoteIds()
    );

    useEffect(() => {
      if (!initialSearchQuery) return;
      setSubjectFilter('all');
      setClassFilter('all');
      setQuery(initialSearchQuery);
      onClearInitialSearchQuery?.();
    }, [initialSearchQuery, onClearInitialSearchQuery]);

    // Direct PDF Viewer State
    const [activePdf, setActivePdf] = useState<ShortNotePdfMeta | null>(null);
    const [activePdfBlob, setActivePdfBlob] = useState<Blob | null>(null);
    const [loadingBlobId, setLoadingBlobId] = useState<string | null>(null);
    const [loadingProgress, setLoadingProgress] = useState<number>(0);
    const [downloadingId, setDownloadingId] = useState<string | null>(null);
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const viewRequestIdRef = useRef<number>(0);

    // Admin Upload / Replace Modal State
    const [showUploadModal, setShowUploadModal] = useState(false);
    const [replacingPdf, setReplacingPdf] = useState<ShortNotePdfMeta | null>(
      null
    );
    const [uploadSubject, setUploadSubject] = useState<PcbSubject>('chemistry');
    const [selectedTemplateId, setSelectedTemplateId] =
      useState<string>('note-chem-01');
    const [customTitle, setCustomTitle] = useState('');
    const [customCode, setCustomCode] = useState('01');
    const [customClassLevel, setCustomClassLevel] =
      useState<ClassLevel>('Class XI');
    const [customBranch, setCustomBranch] = useState('Physical');
    const [customUnit, setCustomUnit] = useState('Unit 1 · Physical Chemistry');
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [uploadError, setUploadError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    useBackButtonLayer(Boolean(activePdf), () => {
      setActivePdf(null);
      setActivePdfBlob(null);
    });
    useBackButtonLayer(Boolean(showUploadModal && isAdmin), () => {
      if (uploading) return false;
      setShowUploadModal(false);
      setReplacingPdf(null);
    });

    // Subscribe in real-time to Admin-uploaded PDFs in Firestore
    const [syncWarning, setSyncWarning] = useState<string | null>(null);
    useEffect(() => {
      const unsub = subscribeToShortNotePdfs(
        (list) => {
          setSyncWarning(null);
          setUploadedPdfs(list);
          setActivePdf((prev) => {
            if (!prev) return null;
            return list.find((item) => item.noteId === prev.noteId) ?? prev;
          });
        },
        (err) => {
          setSyncWarning(formatShortNotePdfError(err));
        }
      );
      return () => unsub();
    }, []);

    useEffect(() => {
      try {
        window.localStorage.setItem(
          REVISED_STORAGE_KEY,
          JSON.stringify(revisedIds)
        );
      } catch {
        // ignore quota errors
      }
    }, [revisedIds]);

    const toggleRevised = useCallback((noteId: string) => {
      setRevisedIds((prev) =>
        prev.includes(noteId)
          ? prev.filter((id) => id !== noteId)
          : [...prev, noteId]
      );
    }, []);

    const subjectChaptersForUpload = useMemo(
      () => SHORT_NOTE_CHAPTERS.filter((c) => c.subject === uploadSubject),
      [uploadSubject]
    );

    const handleSelectTemplate = (templateId: string) => {
      setSelectedTemplateId(templateId);
      if (templateId === 'custom') return;
      const found = SHORT_NOTE_CHAPTERS.find((c) => c.id === templateId);
      if (found) {
        setCustomTitle(found.title);
        setCustomCode(found.code);
        setCustomClassLevel(found.classLevel);
        setCustomBranch(found.branch);
        setCustomUnit(found.neetUnit);
      }
    };

    const openUploadModalForChapter = (preset?: ShortNotePdfMeta) => {
      setUploadError(null);
      setSelectedFile(null);
      setUploadProgress(0);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }

      if (preset) {
        setReplacingPdf(preset);
        setUploadSubject(preset.subject);
        const match = SHORT_NOTE_CHAPTERS.find((c) => c.id === preset.noteId);
        setSelectedTemplateId(match ? match.id : 'custom');
        setCustomTitle(preset.title);
        setCustomCode(preset.code);
        setCustomClassLevel(preset.classLevel);
        setCustomBranch(preset.branch);
        setCustomUnit(preset.neetUnit);
      } else {
        setReplacingPdf(null);
        const defaultSubj: PcbSubject =
          subjectFilter === 'all' ? 'chemistry' : subjectFilter;
        setUploadSubject(defaultSubj);
        const firstCh = SHORT_NOTE_CHAPTERS.find(
          (c) => c.subject === defaultSubj
        );
        if (firstCh) {
          setSelectedTemplateId(firstCh.id);
          setCustomTitle(firstCh.title);
          setCustomCode(firstCh.code);
          setCustomClassLevel(firstCh.classLevel);
          setCustomBranch(firstCh.branch);
          setCustomUnit(firstCh.neetUnit);
        }
      }
      setShowUploadModal(true);
    };

    // Direct View Handler
    const handleViewPdf = useCallback(
      async (meta: ShortNotePdfMeta) => {
        const reqId = ++viewRequestIdRef.current;
        setActivePdf(meta);
        setActivePdfBlob(null);
        setLoadingBlobId(meta.noteId);
        setLoadingProgress(10);
        try {
          const blob = await resolveShortNotePdfBlob(meta, (pct) => {
            if (viewRequestIdRef.current === reqId) {
              setLoadingProgress(pct);
            }
          });
          if (viewRequestIdRef.current !== reqId) return;
          setActivePdfBlob(blob);
        } catch (err) {
          if (viewRequestIdRef.current !== reqId) return;
          onNotify?.(formatShortNotePdfError(err));
          setActivePdf(null);
        } finally {
          if (viewRequestIdRef.current === reqId) {
            setLoadingBlobId(null);
          }
        }
      },
      [onNotify]
    );

    // Direct One-Click Download Handler
    const handleDownloadPdf = useCallback(
      async (meta: ShortNotePdfMeta) => {
        if (downloadingId) return;
        setDownloadingId(meta.noteId);
        try {
          const savedName = await triggerShortNotePdfDownload(meta);
          onNotify?.(`Downloaded ${savedName}`);
        } catch (err) {
          onNotify?.(formatShortNotePdfError(err));
        } finally {
          setDownloadingId(null);
        }
      },
      [downloadingId, onNotify]
    );

    // Admin Upload / Replace Submit Handler
    const handleUploadSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!authUser || !isAdmin) {
        setUploadError('Please sign in with your admin account first.');
        return;
      }
      if (!selectedFile) {
        setUploadError('Please choose a PDF file (.pdf) from your device.');
        return;
      }
      const lowerName = selectedFile.name.toLowerCase();
      const mime = (selectedFile.type || '').toLowerCase();
      const maybePdf =
        lowerName.endsWith('.pdf') ||
        mime === 'application/pdf' ||
        mime === '' ||
        mime === 'application/octet-stream';
      if (!maybePdf) {
        setUploadError('Only PDF files (.pdf) are supported.');
        return;
      }

      const templateChapter =
        selectedTemplateId !== 'custom'
          ? SHORT_NOTE_CHAPTERS.find((c) => c.id === selectedTemplateId)
          : null;

      // If replacing an existing PDF and the admin kept the same chapter/custom entry,
      // preserve replacingPdf.noteId so it overwrites the exact existing PDF.
      const noteId =
        replacingPdf &&
        (selectedTemplateId === replacingPdf.noteId ||
          selectedTemplateId === 'custom')
          ? replacingPdf.noteId
          : templateChapter
          ? templateChapter.id
          : `note-${uploadSubject}-${customCode
              .trim()
              .replace(/[^a-zA-Z0-9]/g, '') || 'custom'}-${Date.now()
              .toString(36)
              .slice(-5)}`;

      const title = (
        templateChapter?.title ||
        customTitle ||
        replacingPdf?.title ||
        ''
      ).trim();
      if (!title) {
        setUploadError('Please enter a chapter title for the PDF.');
        return;
      }

      const fileToUpload = selectedFile;
      setUploading(true);
      setUploadError(null);
      setUploadProgress(2);

      try {
        const uploadedMeta = await uploadShortNotePdfToCloud(
          authUser,
          {
            noteId,
            code: (
              templateChapter?.code ||
              customCode ||
              replacingPdf?.code ||
              '01'
            ).trim(),
            title,
            subject: uploadSubject,
            branch: (
              templateChapter?.branch ||
              customBranch ||
              replacingPdf?.branch ||
              'General'
            ).trim(),
            classLevel:
              templateChapter?.classLevel ||
              customClassLevel ||
              replacingPdf?.classLevel ||
              'Class XI',
            neetUnit: (
              templateChapter?.neetUnit ||
              customUnit ||
              replacingPdf?.neetUnit ||
              'New NMC NEET Syllabus'
            ).trim(),
            linkedChapterId:
              templateChapter?.linkedChapterId ||
              replacingPdf?.linkedChapterId ||
              '',
            file: fileToUpload,
          },
          (pct) => setUploadProgress(pct)
        );

        // Immediately sync local state and active PDF viewer
        setUploadedPdfs(
          mergeWithBuiltInShortNotePdfs(loadCachedShortNotePdfsMeta())
        );

        if (activePdf && activePdf.noteId === uploadedMeta.noteId) {
          const freshBlob = await resolveShortNotePdfBlob(uploadedMeta);
          setActivePdf(uploadedMeta);
          setActivePdfBlob(freshBlob);
        }

        const wasReplacing = Boolean(replacingPdf);
        setShowUploadModal(false);
        setReplacingPdf(null);
        setSelectedFile(null);
        onNotify?.(
          wasReplacing
            ? `Replaced "${uploadedMeta.title}" PDF successfully.`
            : `Published "${uploadedMeta.title}" PDF to Short Notes.`
        );
      } catch (err) {
        setUploadError(formatShortNotePdfError(err));
      } finally {
        setUploading(false);
      }
    };

    const handleDeletePdf = async (meta: ShortNotePdfMeta) => {
      if (!authUser || !isAdmin || meta.isBuiltIn) return;
      setDeletingId(meta.noteId);
      try {
        await deleteShortNotePdfFromCloud(authUser, meta.noteId);
        setUploadedPdfs(
          mergeWithBuiltInShortNotePdfs(loadCachedShortNotePdfsMeta())
        );
        if (activePdf?.noteId === meta.noteId) {
          setActivePdf(null);
          setActivePdfBlob(null);
        }
        onNotify?.(`Removed "${meta.title}" PDF.`);
      } catch (err) {
        onNotify?.(formatShortNotePdfError(err));
      } finally {
        setDeletingId(null);
      }
    };

    const countsBySubject = useMemo(() => {
      const counts: Record<'all' | PcbSubject, number> = {
        all: uploadedPdfs.length,
        chemistry: 0,
        physics: 0,
        biology: 0,
      };
      for (const pdf of uploadedPdfs) {
        counts[pdf.subject] = (counts[pdf.subject] || 0) + 1;
      }
      return counts;
    }, [uploadedPdfs]);

    const filteredPdfs = useMemo(() => {
      const qLower = query.trim().toLowerCase();
      return uploadedPdfs.filter((pdf) => {
        if (subjectFilter !== 'all' && pdf.subject !== subjectFilter) {
          return false;
        }
        if (classFilter !== 'all' && pdf.classLevel !== classFilter) {
          return false;
        }
        if (!qLower) return true;
        return (
          pdf.title.toLowerCase().includes(qLower) ||
          pdf.code.toLowerCase().includes(qLower) ||
          pdf.branch.toLowerCase().includes(qLower) ||
          pdf.neetUnit.toLowerCase().includes(qLower) ||
          pdf.fileName.toLowerCase().includes(qLower) ||
          PCB_SUBJECT_LABELS[pdf.subject].toLowerCase().includes(qLower)
        );
      });
    }, [uploadedPdfs, subjectFilter, classFilter, query]);

    // Shared Admin Upload / Replace PDF Modal (rendered in BOTH list view and active PDF reader view)
    const uploadModalElement =
      showUploadModal && isAdmin ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-[1px]"
          onClick={() => {
            if (!uploading) {
              setShowUploadModal(false);
              setReplacingPdf(null);
            }
          }}
        >
          <div
            className="w-full max-w-md rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] p-6 space-y-4 max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-black text-zinc-900 dark:text-zinc-100">
                  {replacingPdf
                    ? 'Replace Short Note PDF'
                    : 'Upload Short Note PDF'}
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  {replacingPdf
                    ? `Replacing Ch. ${replacingPdf.code} · ${replacingPdf.title}`
                    : 'Only uploaded PDFs appear in Short Notes for direct view & download'}
                </p>
              </div>
              <button
                type="button"
                disabled={uploading}
                onClick={() => {
                  setShowUploadModal(false);
                  setReplacingPdf(null);
                }}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {uploadError && (
              <div className="p-3 rounded-lg border border-red-500/30 bg-red-500/10 text-xs text-red-700 dark:text-red-300 leading-relaxed">
                {uploadError}
              </div>
            )}

            <form onSubmit={handleUploadSubmit} className="space-y-3.5">
              {/* Subject Selector */}
              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Subject
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['chemistry', 'physics', 'biology'] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      disabled={Boolean(replacingPdf)}
                      onClick={() => {
                        setUploadSubject(s);
                        const first = SHORT_NOTE_CHAPTERS.find(
                          (c) => c.subject === s
                        );
                        if (first) {
                          handleSelectTemplate(first.id);
                        }
                      }}
                      className={`py-2 px-3 text-xs font-extrabold rounded-xl border-2 border-b-[3px] transition-all active:translate-y-[1px] active:border-b-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                        uploadSubject === s
                          ? s === 'chemistry'
                            ? 'border-teal-600 border-b-teal-700 bg-teal-500 text-white'
                            : s === 'physics'
                            ? 'border-indigo-600 border-b-indigo-700 bg-indigo-500 text-white'
                            : 'border-emerald-600 border-b-emerald-700 bg-emerald-500 text-white'
                          : 'border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-950 bg-zinc-50 dark:bg-[#181922] text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100'
                      }`}
                    >
                      {PCB_SUBJECT_LABELS[s]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chapter Selector */}
              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Chapter
                </label>
                <select
                  value={selectedTemplateId}
                  disabled={Boolean(replacingPdf)}
                  onChange={(e) => handleSelectTemplate(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 disabled:opacity-70"
                >
                  {subjectChaptersForUpload.map((ch) => (
                    <option key={ch.id} value={ch.id}>
                      Ch. {ch.code} · {ch.title} ({ch.classLevel})
                    </option>
                  ))}
                  <option value="custom">+ Custom Chapter / Note Title</option>
                </select>
              </div>

              {selectedTemplateId === 'custom' && (
                <div className="space-y-3 pt-1">
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                        Ch. Code
                      </label>
                      <input
                        type="text"
                        value={customCode}
                        onChange={(e) => setCustomCode(e.target.value)}
                        placeholder="01"
                        className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] text-zinc-900 dark:text-zinc-100"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                        Class
                      </label>
                      <select
                        value={customClassLevel}
                        onChange={(e) =>
                          setCustomClassLevel(e.target.value as ClassLevel)
                        }
                        className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] text-zinc-900 dark:text-zinc-100"
                      >
                        <option value="Class XI">Class XI</option>
                        <option value="Class XII">Class XII</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                      PDF Title
                    </label>
                    <input
                      type="text"
                      required
                      value={customTitle}
                      onChange={(e) => setCustomTitle(e.target.value)}
                      placeholder="e.g., Mole Concept Short Notes"
                      className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] text-zinc-900 dark:text-zinc-100"
                    />
                  </div>
                </div>
              )}

              {/* PDF File Input */}
              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  {replacingPdf
                    ? 'Select New Replacement PDF File (.pdf)'
                    : 'Select PDF File (.pdf)'}
                </label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={(e) => {
                    const f = e.target.files?.[0] ?? null;
                    setSelectedFile(f);
                    setUploadError(null);
                  }}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full p-4 rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 bg-zinc-50/70 dark:bg-[#18181C] hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors text-center space-y-1.5 cursor-pointer"
                >
                  <FileUp className="w-5 h-5 mx-auto text-zinc-500 dark:text-zinc-400" />
                  {selectedFile ? (
                    <div>
                      <p className="text-xs font-medium text-zinc-900 dark:text-zinc-100 truncate">
                        {selectedFile.name}
                      </p>
                      <p className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                        {formatPdfFileSize(selectedFile.size)} · Ready to{' '}
                        {replacingPdf ? 'replace' : 'publish'}
                      </p>
                    </div>
                  ) : (
                    <div>
                      <p className="text-xs font-medium text-zinc-700 dark:text-zinc-200">
                        Tap to choose PDF from your device
                      </p>
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                        {replacingPdf
                          ? `Current file: ${replacingPdf.fileName} (${formatPdfFileSize(replacingPdf.fileSizeBytes)})`
                          : 'Handwritten or digital PDF notes'}
                      </p>
                    </div>
                  )}
                </button>
              </div>

              {uploading && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono text-zinc-600 dark:text-zinc-400">
                    <span>
                      {replacingPdf
                        ? 'Replacing & publishing PDF...'
                        : 'Uploading & publishing PDF...'}
                    </span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden p-[2px]">
                    <div
                      className="relative h-full rounded-full bg-emerald-500 transition-all duration-200 overflow-hidden"
                      style={{ width: `${uploadProgress}%` }}
                    >
                      <div className="absolute inset-x-1 top-0.5 h-1 rounded-full bg-white/30" />
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => {
                    setShowUploadModal(false);
                    setReplacingPdf(null);
                  }}
                  className="px-3.5 py-2 text-xs font-extrabold rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#181922] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-[#1E202C] active:translate-y-[1px] active:border-b-2 transition-all cursor-pointer disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploading || !selectedFile}
                  className="px-4 py-2 text-xs font-extrabold rounded-xl border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 bg-emerald-500 text-white hover:bg-emerald-400 active:translate-y-[2px] active:border-b-2 transition-all inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {uploading ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Upload className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {uploading
                      ? 'Publishing...'
                      : replacingPdf
                      ? 'Replace & Publish PDF'
                      : 'Upload & Publish PDF'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null;

    // =========================================================================
    // DIRECT IN-APP PDF READER VIEW
    // =========================================================================
    if (activePdf) {
      const isRevised = revisedIds.includes(activePdf.noteId);
      const isDownloading = downloadingId === activePdf.noteId;

      return (
        <div className="space-y-5">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setActivePdf(null);
                setActivePdfBlob(null);
              }}
              className="inline-flex items-center gap-2 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Short Note PDFs</span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => toggleRevised(activePdf.noteId)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                  isRevised
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                    : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F]'
                }`}
              >
                {isRevised ? (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                ) : (
                  <Circle className="w-3.5 h-3.5" />
                )}
                <span>{isRevised ? 'Marked Revised' : 'Mark as Revised'}</span>
              </button>

              {isAdmin && (
                <button
                  type="button"
                  onClick={() => openUploadModalForChapter(activePdf)}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Replace PDF</span>
                </button>
              )}

              {activePdf.linkedChapterId && (
                <button
                  type="button"
                  onClick={() =>
                    onStartChapter(activePdf.linkedChapterId, 'study', 'all')
                  }
                  className="px-3.5 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Practice Chapter MCQs</span>
                </button>
              )}
            </div>
          </div>

          {/* Chapter PDF Header Card */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: MOTION_EASE }}
            className="p-5 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                {PCB_SUBJECT_LABELS[activePdf.subject]} · {activePdf.branch} ·{' '}
                {activePdf.classLevel} · Ch. {activePdf.code}
              </p>
              <h1 className="mt-1 text-lg sm:text-xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">
                <span className="ncert-highlight-sweep" data-swept="true">
                  {activePdf.title}
                </span>
              </h1>
              <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                {activePdf.neetUnit} · {formatPdfFileSize(activePdf.fileSizeBytes)}
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleDownloadPdf(activePdf)}
              disabled={isDownloading}
              className="px-4 py-2 text-xs font-extrabold rounded-xl border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 bg-emerald-500 text-white hover:bg-emerald-400 active:translate-y-[2px] active:border-b-2 transition-all inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer disabled:opacity-60"
            >
              {isDownloading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              <span>
                {isDownloading ? 'Downloading PDF...' : 'Download PDF File'}
              </span>
            </button>
          </motion.div>

          {/* Direct PDF Viewer Canvas Stage */}
          {loadingBlobId === activePdf.noteId || !activePdfBlob ? (
            <div className="p-16 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] flex flex-col items-center justify-center gap-3 text-center">
              <Loader2 className="w-6 h-6 animate-spin text-zinc-600 dark:text-zinc-300" />
              <div className="space-y-1">
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  Opening PDF ({loadingProgress}%)...
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Cached on your device for instant offline access
                </p>
              </div>
            </div>
          ) : (
            <DirectPdfViewer
              blob={activePdfBlob}
              title={activePdf.title}
              fileName={activePdf.fileName}
              onDownload={() => handleDownloadPdf(activePdf)}
              isDownloading={isDownloading}
            />
          )}

          {uploadModalElement}
        </div>
      );
    }

    // =========================================================================
    // UPLOADED SHORT NOTE PDFs LIST VIEW
    // =========================================================================
    return (
      <>
      <div className="kyn-reading-surface kyn-reading-scale-content space-y-6">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">
              Short Notes PDFs
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search uploaded PDF..."
                className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm font-semibold rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-emerald-500"
              />
            </div>

            {isAdmin && (
              <button
                type="button"
                onClick={() => openUploadModalForChapter()}
                className="px-3.5 py-2 text-xs font-extrabold rounded-xl border-2 border-b-[4px] border-emerald-600 border-b-emerald-700 bg-emerald-500 text-white hover:bg-emerald-400 active:translate-y-[2px] active:border-b-2 transition-all inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <FileUp className="w-3.5 h-3.5" />
                <span>Upload Short Note PDF</span>
              </button>
            )}
          </div>
        </div>

        {syncWarning && (
          <div className="p-3 rounded-lg border border-amber-500/40 bg-amber-500/10 text-xs text-amber-800 dark:text-amber-200 flex items-center justify-between gap-2">
            <span>Showing cached PDFs ({syncWarning})</span>
            <button
              type="button"
              onClick={() => setSyncWarning(null)}
              className="p-0.5 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Filter Bar (Only Uploaded PDFs) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1 p-1.5 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border-2 border-b-[3px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950">
            {(
              [
                ['all', `All PDFs (${countsBySubject.all})`],
                ['chemistry', `Chemistry (${countsBySubject.chemistry})`],
                ['physics', `Physics (${countsBySubject.physics})`],
                ['biology', `Biology (${countsBySubject.biology})`],
              ] as const
            ).map(([subjKey, label]) => {
              const active = subjectFilter === subjKey;
              return (
                <button
                  key={subjKey}
                  type="button"
                  onClick={() => setSubjectFilter(subjKey)}
                  className={`relative px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'text-zinc-900 dark:text-zinc-100'
                      : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="notes-subject-pill"
                      transition={{ duration: 0.22, ease: MOTION_EASE }}
                      className="absolute inset-0 rounded-md bg-white dark:bg-zinc-800 shadow-xs"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {subjKey !== 'all' && (
                      <span
                        aria-hidden="true"
                        className={`w-2 h-2 rounded-full ${resolveSubjectPalette(subjKey).dot}`}
                      />
                    )}
                    {label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1 p-1.5 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border-2 border-b-[3px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950">
            {(['all', 'Class XI', 'Class XII'] as const).map((lvl) => {
              const active = classFilter === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setClassFilter(lvl)}
                  className={`relative px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'text-zinc-900 dark:text-zinc-100'
                      : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="notes-class-pill"
                      transition={{ duration: 0.22, ease: MOTION_EASE }}
                      className="absolute inset-0 rounded-md bg-white dark:bg-zinc-800 shadow-xs"
                    />
                  )}
                  <span className="relative z-10">
                    {lvl === 'all' ? 'All Classes' : lvl}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Uploaded PDF Cards Grid */}
        {filteredPdfs.length === 0 ? (
          <div className="p-10 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#14151D] text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border-2 border-b-[3px] border-zinc-200 dark:border-zinc-800 flex items-center justify-center mx-auto text-zinc-500 dark:text-zinc-400">
              <FileText className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h2 className="text-base font-black text-zinc-900 dark:text-zinc-100">
                No uploaded PDFs in this filter yet
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-md mx-auto">
                {subjectFilter !== 'all' || classFilter !== 'all' || query.trim() !== ''
                  ? `Reset your active filters to view all uploaded Short Note PDFs.`
                  : `No PDFs uploaded yet.`}
              </p>
            </div>
            {(subjectFilter !== 'all' || classFilter !== 'all' || query.trim() !== '') && (
              <button
                type="button"
                onClick={() => {
                  setSubjectFilter('all');
                  setClassFilter('all');
                  setQuery('');
                }}
                className="px-4 py-2 text-xs font-extrabold rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-950 bg-white dark:bg-[#181922] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#1E202C] active:translate-y-[1px] active:border-b-2 transition-all cursor-pointer"
              >
                Show All Uploaded PDFs ({countsBySubject.all})
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPdfs.map((pdf, idx) => {
              const isRevised = revisedIds.includes(pdf.noteId);
              const isDownloading = downloadingId === pdf.noteId;
              const isDeleting = deletingId === pdf.noteId;
              const palette = resolveSubjectPalette(pdf.subject, pdf.branch);

              return (
                <motion.div
                  key={`${subjectFilter}-${classFilter}-${pdf.noteId}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.22,
                    delay: Math.min(0.24, idx * 0.025),
                    ease: MOTION_EASE,
                  }}
                  whileHover={{ y: -2 }}
                  className={`group p-5 rounded-3xl border-2 border-b-[5px] border-zinc-200/90 dark:border-zinc-800 border-b-zinc-300 dark:border-b-zinc-950 hover:border-zinc-300 dark:hover:border-zinc-700 border-t-[4px] ${palette.topAccent} bg-white dark:bg-[#14151D] transition-colors flex flex-col justify-between gap-4`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className={`text-xs font-mono font-semibold tabular-nums ${palette.text}`}>
                          {PCB_SUBJECT_LABELS[pdf.subject]} · {pdf.classLevel} · Ch.{' '}
                          {pdf.code} · {pdf.branch}
                        </p>
                        <h3 className="mt-1.5 text-base font-black text-zinc-900 dark:text-zinc-100 leading-snug">
                          <span className="ncert-highlight-sweep">
                            {pdf.title}
                          </span>
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleRevised(pdf.noteId)}
                        title={
                          isRevised
                            ? 'Mark as unrevised'
                            : 'Mark PDF as revised'
                        }
                        className={`shrink-0 p-1 rounded-md transition-colors cursor-pointer ${
                          isRevised
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-zinc-300 dark:text-zinc-700 hover:text-zinc-500 dark:hover:text-zinc-400'
                        }`}
                      >
                        {isRevised ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : (
                          <Circle className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="font-mono text-emerald-600 dark:text-emerald-400 font-medium">
                        PDF Uploaded
                      </span>
                      <span className="text-zinc-300 dark:text-zinc-700">·</span>
                      <span className="font-mono">
                        {formatPdfFileSize(pdf.fileSizeBytes)}
                      </span>
                      <span className="text-zinc-300 dark:text-zinc-700">·</span>
                      <span className="truncate max-w-[200px]">
                        {pdf.neetUnit}
                      </span>
                    </div>
                  </div>

                  {/* Direct View & Direct Download Actions */}
                  <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleViewPdf(pdf)}
                      className={`flex-1 px-3.5 py-2.5 text-xs font-extrabold rounded-xl border-2 border-b-[4px] text-white active:translate-y-[2px] active:border-b-2 transition-all whitespace-nowrap inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                        pdf.subject === 'chemistry'
                          ? 'bg-teal-500 border-teal-600 border-b-teal-700 hover:bg-teal-400'
                          : pdf.subject === 'physics'
                          ? 'bg-indigo-500 border-indigo-600 border-b-indigo-700 hover:bg-indigo-400'
                          : 'bg-emerald-500 border-emerald-600 border-b-emerald-700 hover:bg-emerald-400'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View PDF</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDownloadPdf(pdf)}
                      disabled={isDownloading}
                      className="px-3.5 py-2.5 text-xs font-extrabold rounded-xl border-2 border-b-[3px] border-zinc-200 dark:border-zinc-700 border-b-zinc-300 dark:border-b-zinc-950 bg-zinc-50 dark:bg-[#181922] text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-[#1E202C] active:translate-y-[1px] active:border-b-2 transition-all whitespace-nowrap inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                    >
                      {isDownloading ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Download className="w-3.5 h-3.5" />
                      )}
                      <span>{isDownloading ? 'Saving...' : 'Download'}</span>
                    </button>

                    {pdf.linkedChapterId && (
                      <button
                        type="button"
                        onClick={() =>
                          onStartChapter(pdf.linkedChapterId, 'study', 'all')
                        }
                        title="Practice Chapter MCQs"
                        className="px-3 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] transition-colors whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>MCQs</span>
                      </button>
                    )}

                    {isAdmin && (
                      <>
                        <button
                          type="button"
                          onClick={() => openUploadModalForChapter(pdf)}
                          title="Replace PDF file"
                          className="px-2.5 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          <span>Replace PDF</span>
                        </button>
                        {!pdf.isBuiltIn && (
                          <button
                            type="button"
                            onClick={() => handleDeletePdf(pdf)}
                            disabled={isDeleting}
                            title="Delete uploaded PDF"
                            className="p-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-red-600 hover:border-red-500/40 transition-colors cursor-pointer disabled:opacity-50"
                          >
                            {isDeleting ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <Trash2 className="w-3.5 h-3.5" />
                            )}
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {uploadModalElement}
      </div>
      <ReadingFocusBar
        accent={
          subjectFilter === 'physics'
            ? 'indigo'
            : subjectFilter === 'chemistry'
            ? 'teal'
            : 'emerald'
        }
      />
      </>
    );
  }
);

import React, { useEffect, useRef, useState } from 'react';
import {
  Download,
  FileText,
  Loader2,
  Maximize2,
  Minimize2,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useBackButtonLayer } from '../utils/backNavigation';

interface DirectPdfViewerProps {
  blob: Blob;
  title: string;
  fileName: string;
  onDownload: () => void;
  isDownloading?: boolean;
}

interface PdfPageCanvasProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  pdfDoc: any;
  pageNumber: number;
  totalPages: number;
  zoomScale: number;
  fitNonce: number;
}

const PdfPageCanvas: React.FC<PdfPageCanvasProps> = React.memo(
  ({ pdfDoc, pageNumber, totalPages, zoomScale, fitNonce }) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const containerRef = useRef<HTMLDivElement | null>(null);
    const [shouldRender, setShouldRender] = useState(pageNumber <= 2);
    const [rendering, setRendering] = useState(pageNumber <= 2);
    const [pageError, setPageError] = useState<string | null>(null);
    const [pageRetryNonce, setPageRetryNonce] = useState(0);

    // Lazily activate rendering when a page scrolls near the viewport (prevents OOM/blank canvases on large uploaded PDFs)
    useEffect(() => {
      if (shouldRender) return;
      const el = containerRef.current;
      if (!el || typeof IntersectionObserver === 'undefined') {
        setShouldRender(true);
        return;
      }
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setShouldRender(true);
            observer.disconnect();
          }
        },
        { rootMargin: '700px 0px' }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }, [shouldRender]);

    useEffect(() => {
      if (!shouldRender) return;
      let cancelled = false;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let renderTask: any = null;

      const renderPage = async () => {
        if (!pdfDoc || !canvasRef.current || !containerRef.current) return;
        setRendering(true);
        setPageError(null);
        try {
          const page = await pdfDoc.getPage(pageNumber);
          if (cancelled) return;

          const containerWidth = Math.max(
            280,
            containerRef.current.clientWidth - 24
          );
          const unscaledViewport = page.getViewport({ scale: 1 });
          const fitScale = containerWidth / unscaledViewport.width;
          const displayScale = fitScale * zoomScale;

          // Cap devicePixelRatio at 2 for crisp text without excessive GPU memory on mobile
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const renderViewport = page.getViewport({
            scale: displayScale * dpr,
          });

          const canvas = canvasRef.current;
          const ctx = canvas.getContext('2d');
          if (!ctx) return;

          canvas.width = Math.floor(renderViewport.width);
          canvas.height = Math.floor(renderViewport.height);
          canvas.style.width = `${Math.floor(renderViewport.width / dpr)}px`;
          canvas.style.height = `${Math.floor(renderViewport.height / dpr)}px`;

          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          renderTask = page.render({
            canvasContext: ctx,
            viewport: renderViewport,
          });
          await renderTask.promise;
        } catch (err) {
          const errName = (err as { name?: string } | null)?.name;
          if (!cancelled && errName !== 'RenderingCancelledException') {
            setPageError(
              err instanceof Error ? err.message : 'Could not render this page.'
            );
          }
        } finally {
          if (!cancelled) {
            setRendering(false);
          }
        }
      };

      void renderPage();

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
    }, [shouldRender, pdfDoc, pageNumber, zoomScale, fitNonce, pageRetryNonce]);

    return (
      <div
        ref={containerRef}
        className="w-full flex flex-col items-center justify-center"
      >
        <div className="relative rounded-lg overflow-hidden shadow-md border border-zinc-200 dark:border-zinc-800 bg-white max-w-full overflow-x-auto min-w-[260px] min-h-[340px] flex items-center justify-center">
          {!shouldRender ? (
            <div className="py-24 px-8 text-xs font-mono text-zinc-400">
              Page {pageNumber}
            </div>
          ) : pageError ? (
            <div className="py-12 px-6 text-center space-y-2.5 max-w-xs">
              <p className="text-xs font-medium text-rose-600">{pageError}</p>
              <button
                type="button"
                onClick={() => setPageRetryNonce((n) => n + 1)}
                className="px-3 py-1.5 text-xs font-medium rounded-md border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Retry Page {pageNumber}</span>
              </button>
            </div>
          ) : (
            <>
              {rendering && (
                <div className="absolute inset-0 flex items-center justify-center bg-white/75 z-10">
                  <Loader2 className="w-5 h-5 animate-spin text-zinc-500" />
                </div>
              )}
              <canvas ref={canvasRef} className="block mx-auto" />
            </>
          )}
        </div>
        <span className="mt-1.5 text-[11px] font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
          Page {pageNumber} of {totalPages}
        </span>
      </div>
    );
  }
);

export const DirectPdfViewer: React.FC<DirectPdfViewerProps> = ({
  blob,
  title,
  fileName,
  onDownload,
  isDownloading = false,
}) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [pdfDoc, setPdfDoc] = useState<any | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [loadingDoc, setLoadingDoc] = useState(true);
  const [renderError, setRenderError] = useState<string | null>(null);
  const [zoomScale, setZoomScale] = useState(1);
  const [fullscreen, setFullscreen] = useState(false);
  const [blobUrl, setBlobUrl] = useState<string | null>(null);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [fitNonce, setFitNonce] = useState(0);

  useBackButtonLayer(fullscreen, () => setFullscreen(false));

  useEffect(() => {
    const t = window.setTimeout(() => setFitNonce((n) => n + 1), 60);
    return () => window.clearTimeout(t);
  }, [fullscreen]);

  useEffect(() => {
    let timer: number | null = null;
    let lastW = window.innerWidth;
    const onResize = () => {
      if (Math.abs(window.innerWidth - lastW) < 16) return;
      lastW = window.innerWidth;
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(() => setFitNonce((n) => n + 1), 200);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const url = URL.createObjectURL(blob);
    setBlobUrl(url);
    return () => {
      URL.revokeObjectURL(url);
    };
  }, [blob]);

  useEffect(() => {
    let cancelled = false;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let loadedDoc: any = null;

    const loadPdf = async () => {
      setPdfDoc(null);
      setPageCount(0);
      setLoadingDoc(true);
      setRenderError(null);
      try {
        const { loadPdfjs, openPdfDocument } = await import('../utils/pdfjsLoader');
        const pdfjsLib = await loadPdfjs();
        if (cancelled) return;

        const arrayBuf = await blob.arrayBuffer();
        if (cancelled) return;

        loadedDoc = await openPdfDocument(pdfjsLib, new Uint8Array(arrayBuf));
        if (cancelled) {
          loadedDoc.destroy?.();
          return;
        }

        setPdfDoc(loadedDoc);
        setPageCount(loadedDoc.numPages || 1);
      } catch (err) {
        if (!cancelled) {
          setRenderError(
            err instanceof Error ? err.message : 'Could not render PDF inline.'
          );
        }
      } finally {
        if (!cancelled) {
          setLoadingDoc(false);
        }
      }
    };

    void loadPdf();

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
  }, [blob, reloadNonce]);

  const pageNumbers = Array.from({ length: pageCount }, (_, i) => i + 1);

  return (
    <div
      className={
        fullscreen
          ? 'fixed inset-0 z-50 bg-[#FAFAFA] dark:bg-[#0A0A0B] pt-safe pb-safe flex flex-col'
          : 'rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#131316] overflow-hidden flex flex-col'
      }
    >
      {/* Viewer Control Bar */}
      <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#131316] flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-800/90 flex items-center justify-center text-zinc-700 dark:text-zinc-200 shrink-0">
            <FileText className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h2 className="text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate">
              {title}
            </h2>
            <p className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 truncate">
              {fileName}
              {pageCount > 0 ? ` · ${pageCount} ${pageCount === 1 ? 'Page' : 'Pages'}` : ''}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {/* Zoom Controls */}
          <div className="inline-flex items-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] p-0.5">
            <button
              type="button"
              onClick={() =>
                setZoomScale((z) => Math.max(0.6, Number((z - 0.2).toFixed(2))))
              }
              title="Zoom out"
              className="p-1.5 rounded-md text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoomScale(1)}
              title="Reset zoom to fit width"
              className="px-2 py-1 text-[11px] font-mono tabular-nums text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 rounded-md transition-colors cursor-pointer"
            >
              {Math.round(zoomScale * 100)}%
            </button>
            <button
              type="button"
              onClick={() =>
                setZoomScale((z) => Math.min(2.4, Number((z + 0.2).toFixed(2))))
              }
              title="Zoom in"
              className="p-1.5 rounded-md text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            {zoomScale !== 1 && (
              <button
                type="button"
                onClick={() => setZoomScale(1)}
                title="Fit width"
                className="p-1.5 rounded-md text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* Fullscreen Toggle */}
          <button
            type="button"
            onClick={() => setFullscreen((f) => !f)}
            title={fullscreen ? 'Exit full screen' : 'Full screen PDF view'}
            className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181C] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            {fullscreen ? (
              <Minimize2 className="w-3.5 h-3.5" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" />
            )}
          </button>

          {/* Direct One-Click Download Button */}
          <button
            type="button"
            onClick={onDownload}
            disabled={isDownloading}
            className="px-3.5 py-1.5 text-xs font-medium rounded-lg bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 transition-colors inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
          >
            {isDownloading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Download className="w-3.5 h-3.5" />
            )}
            <span>{isDownloading ? 'Downloading...' : 'Download PDF'}</span>
          </button>
        </div>
      </div>

      {/* PDF Canvas Pages Stage */}
      <div
        className={`w-full bg-zinc-100/90 dark:bg-[#0E0E11] overflow-y-auto p-3 sm:p-6 space-y-6 ${
          fullscreen ? 'flex-1' : 'max-h-[82vh] min-h-[480px]'
        }`}
      >
        {loadingDoc ? (
          <div className="py-24 flex flex-col items-center justify-center gap-3 text-zinc-500 dark:text-zinc-400">
            <Loader2 className="w-6 h-6 animate-spin" />
            <p className="text-xs font-medium">Loading PDF pages...</p>
          </div>
        ) : renderError ? (
          <div className="py-12 px-4 text-center space-y-3 max-w-md mx-auto">
            <p className="text-sm font-semibold text-rose-600 dark:text-rose-400">
              Inline PDF preview unavailable
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">{renderError}</p>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setReloadNonce((n) => n + 1)}
                className="px-3.5 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#131316] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retry Preview</span>
              </button>
              <button
                type="button"
                onClick={onDownload}
                className="px-4 py-2 text-xs font-medium rounded-lg bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </button>
            </div>
            {blobUrl && (
              <div className="mt-4 w-full h-[540px] bg-white dark:bg-zinc-900 rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-800 hidden sm:block">
                <object data={blobUrl} type="application/pdf" className="w-full h-full">
                  <span />
                </object>
              </div>
            )}
          </div>
        ) : (
          pageNumbers.map((pageNum) => (
            <PdfPageCanvas
              key={pageNum}
              pdfDoc={pdfDoc}
              pageNumber={pageNum}
              totalPages={pageCount}
              zoomScale={zoomScale}
              fitNonce={fitNonce}
            />
          ))
        )}
      </div>
    </div>
  );
};

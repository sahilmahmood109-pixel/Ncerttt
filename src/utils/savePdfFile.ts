import { Capacitor } from './capacitorBridge';

interface CapFilesystemPlugin {
  writeFile?: (opts: {
    path: string;
    data: string;
    directory: string;
    recursive?: boolean;
  }) => Promise<{ uri?: string }>;
}

interface CapSharePlugin {
  share?: (opts: {
    title?: string;
    text?: string;
    url?: string;
    dialogTitle?: string;
  }) => Promise<unknown>;
}

function getCapPlugin<T>(name: string): T | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as { Capacitor?: { Plugins?: Record<string, unknown> } };
  return (w.Capacitor?.Plugins?.[name] as T | undefined) ?? null;
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = result.indexOf(',');
      if (commaIdx === -1) {
        reject(new Error('Could not encode PDF data.'));
        return;
      }
      resolve(result.slice(commaIdx + 1));
    };
    reader.onerror = () => reject(new Error('Failed to read PDF blob.'));
    reader.readAsDataURL(blob);
  });
}

/**
 * Saves a generated PDF directly across Android APK (Capacitor Filesystem + Share)
 * and desktop/mobile web browsers (<a download>).
 */
export async function savePdfFile(
  pdfBlob: Blob,
  filename: string,
  title: string
): Promise<string> {
  if (Capacitor.isNativePlatform()) {
    const fs = getCapPlugin<CapFilesystemPlugin>('Filesystem');
    const share = getCapPlugin<CapSharePlugin>('Share');

    if (fs?.writeFile) {
      const base64Data = await blobToBase64(pdfBlob);
      const relativePath = `KnowYourNCERT/${filename}`;
      const saved = await fs.writeFile({
        path: relativePath,
        data: base64Data,
        directory: 'DOCUMENTS',
        recursive: true,
      });

      if (share?.share && saved?.uri) {
        try {
          await share.share({
            title,
            url: saved.uri,
            dialogTitle: 'Open or Save Mock Test PDF',
          });
        } catch {
          // User dismissed share sheet — file is already saved in Documents/KnowYourNCERT/
        }
      }
      return `Documents/${relativePath}`;
    }

    // Fallback for older APK builds without Filesystem plugin
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        const pdfFile = new File([pdfBlob], filename, { type: 'application/pdf' });
        if (typeof navigator.canShare === 'function' && navigator.canShare({ files: [pdfFile] })) {
          await navigator.share({ title, files: [pdfFile] });
          return filename;
        }
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          return filename;
        }
      }
    }
  }

  // Direct browser download
  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    const blobUrl = URL.createObjectURL(pdfBlob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = filename;
    link.rel = 'noopener';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 30000);
    return filename;
  }

  throw new Error('Direct PDF download is not supported in this environment.');
}

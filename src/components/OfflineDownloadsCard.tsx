import React, { useEffect, useState } from 'react';
import { CheckCircle2, Download, HardDrive, Loader2, Trash2, WifiOff } from 'lucide-react';
import {
  OFFLINE_PACKS,
  downloadOfflinePack,
  getOfflinePackStatuses,
  isOfflineCacheSupported,
  removeOfflinePack,
  type OfflinePackDef,
} from '../utils/offlineCache';

interface OfflineDownloadsCardProps {
  onNotify?: (msg: string) => void;
}

export const OfflineDownloadsCard: React.FC<OfflineDownloadsCardProps> = ({ onNotify }) => {
  const supported = isOfflineCacheSupported();
  const [statuses, setStatuses] = useState<Record<string, boolean>>({});
  const [busyId, setBusyId] = useState<string | null>(null);
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    if (!supported) return;
    let active = true;
    void getOfflinePackStatuses().then((next) => {
      if (active) setStatuses(next);
    });
    return () => {
      active = false;
    };
  }, [supported]);

  const handleDownload = async (pack: OfflinePackDef) => {
    if (busyId) return;
    setBusyId(pack.id);
    setProgress(5);
    const ok = await downloadOfflinePack(pack.id, (pct) => setProgress(pct));
    setBusyId(null);
    setProgress(0);
    if (ok) {
      setStatuses((prev) => ({ ...prev, [pack.id]: true }));
      onNotify?.(`${pack.title} saved for offline study!`);
    } else {
      onNotify?.(`Could not download ${pack.title}. Check internet and retry.`);
    }
  };

  const handleRemove = async (pack: OfflinePackDef) => {
    await removeOfflinePack(pack.id);
    setStatuses((prev) => ({ ...prev, [pack.id]: false }));
    onNotify?.(`Removed offline copy of ${pack.title}.`);
  };

  const savedCount = OFFLINE_PACKS.filter((p) => statuses[p.id]).length;

  return (
    <div className="rounded-3xl border-2 border-b-[5px] border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#15161F] p-5 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <HardDrive className="w-4 h-4 text-sky-500" />
          <h2 className="text-sm font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Offline Study Packs
          </h2>
        </div>
        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 tabular-nums">
          {savedCount} / {OFFLINE_PACKS.length} Saved
        </span>
      </div>

      {!supported ? (
        <div className="rounded-xl border-2 border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-3 text-xs font-semibold text-zinc-500 flex items-center gap-2">
          <WifiOff className="w-4 h-4 shrink-0" />
          <span>Offline caching is not supported in this browser mode.</span>
        </div>
      ) : (
        <div className="space-y-2.5">
          {OFFLINE_PACKS.map((pack) => {
            const isSaved = Boolean(statuses[pack.id]);
            const isBusy = busyId === pack.id;

            return (
              <div
                key={pack.id}
                className="rounded-2xl border-2 border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 p-3.5 flex flex-wrap items-center justify-between gap-3"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-black text-zinc-900 dark:text-zinc-50 truncate">
                      {pack.title}
                    </p>
                    <span className="text-[10.5px] font-extrabold text-zinc-400 tabular-nums shrink-0">
                      {pack.approxSize}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mt-0.5">
                    {pack.subtitle}
                  </p>
                  {isBusy && (
                    <div className="mt-2 h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                      <div
                        className="h-full bg-sky-500 transition-all duration-200"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  )}
                </div>

                {isSaved ? (
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-black">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Offline</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemove(pack)}
                      aria-label={`Remove ${pack.title}`}
                      className="p-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 text-zinc-400 hover:text-rose-600 hover:border-rose-300 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={Boolean(busyId)}
                    onClick={() => handleDownload(pack)}
                    className="px-3 py-1.5 rounded-xl border-2 border-b-[3px] border-sky-600 bg-sky-500 hover:bg-sky-600 disabled:opacity-60 text-white text-xs font-black inline-flex items-center gap-1.5 cursor-pointer shrink-0 active:translate-y-[1px] active:border-b-2"
                  >
                    {isBusy ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>{progress}%</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-3.5 h-3.5" />
                        <span>Save</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

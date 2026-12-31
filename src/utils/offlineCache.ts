export const OFFLINE_CACHE_NAME = 'kyn-offline-study-v1';

export interface OfflinePackDef {
  id: 'pagewise-bio' | 'pagewise-chem' | 'flashcards' | 'bio-explanations';
  title: string;
  subtitle: string;
  approxSize: string;
  urls: string[];
}

export const OFFLINE_PACKS: OfflinePackDef[] = [
  {
    id: 'pagewise-bio',
    title: 'PageWise Biology (32 Ch)',
    subtitle: 'All digital pages, PYQ line tags & Page Crux summaries',
    approxSize: '3.4 MB',
    urls: ['/data/pagewise-bio.json', '/data/pagewise-summaries.json'],
  },
  {
    id: 'pagewise-chem',
    title: 'PageWise Chemistry (21 Ch)',
    subtitle: '586 NCERT pages & instant Page Crux summaries',
    approxSize: '3.1 MB',
    urls: ['/data/pagewise-chem.json', '/data/pagewise-chem-summaries.json'],
  },
  {
    id: 'flashcards',
    title: 'All 5,086 Flashcards (PCB)',
    subtitle: 'Zoology, Botany, Chemistry & Physics with NCERT graphs',
    approxSize: '2.6 MB',
    urls: [
      '/data/flashcards/manifest.json',
      '/data/flashcards/zoology.json',
      '/data/flashcards/botany.json',
      '/data/flashcards/chemistry.json',
      '/data/flashcards/physics.json',
    ],
  },
  {
    id: 'bio-explanations',
    title: 'Bio Detailed Explanations',
    subtitle: '5,113+ Google AI Overview-style MCQ explanations',
    approxSize: '5.7 MB',
    urls: ['/data/bio-detailed-explanations.json'],
  },
];

export function isOfflineCacheSupported(): boolean {
  return typeof window !== 'undefined' && 'caches' in window;
}

export async function getOfflinePackStatuses(): Promise<Record<string, boolean>> {
  const result: Record<string, boolean> = {};
  for (const p of OFFLINE_PACKS) result[p.id] = false;
  if (!isOfflineCacheSupported()) return result;

  try {
    const cache = await caches.open(OFFLINE_CACHE_NAME);
    for (const pack of OFFLINE_PACKS) {
      let allCached = true;
      for (const url of pack.urls) {
        const hit = await cache.match(url);
        if (!hit) {
          allCached = false;
          break;
        }
      }
      result[pack.id] = allCached;
    }
  } catch {
    // ignore cache errors
  }
  return result;
}

export async function downloadOfflinePack(
  packId: OfflinePackDef['id'],
  onProgress?: (pct: number) => void
): Promise<boolean> {
  if (!isOfflineCacheSupported()) return false;
  const pack = OFFLINE_PACKS.find((p) => p.id === packId);
  if (!pack) return false;

  try {
    const cache = await caches.open(OFFLINE_CACHE_NAME);
    let done = 0;
    for (const url of pack.urls) {
      const res = await fetch(url, { cache: 'reload' });
      if (!res.ok) throw new Error(`Failed to fetch ${url} (${res.status})`);
      await cache.put(url, res);
      done++;
      onProgress?.(Math.round((done / pack.urls.length) * 100));
    }
    return true;
  } catch {
    return false;
  }
}

export async function removeOfflinePack(packId: OfflinePackDef['id']): Promise<void> {
  if (!isOfflineCacheSupported()) return;
  const pack = OFFLINE_PACKS.find((p) => p.id === packId);
  if (!pack) return;
  try {
    const cache = await caches.open(OFFLINE_CACHE_NAME);
    await Promise.all(pack.urls.map((u) => cache.delete(u)));
  } catch {
    // ignore
  }
}

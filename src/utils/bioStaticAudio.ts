import { User } from 'firebase/auth';
import { BioVoiceName } from '../data/biologyAudioScripts';
import {
  isNativeApp,
  looksLikeHtmlResponse,
  requestApiJson,
  resolveApiUrl,
} from './apiUrl';
import { VoiceHighlightCue } from './bioVoiceCache';
import { sanitizeVoiceCuesList } from './bioPublishedVoice';

export interface StaticBioAudioManifestEntry {
  audioId: string;
  chapterId: string;
  pageNumber: number;
  voiceName: BioVoiceName;
  ttsEngine: string;
  mimeType: string;
  audioUrl: string;
  metaUrl: string;
  durationSec: number;
  fileSizeBytes: number;
  cuesCount: number;
  updatedAtIso: string;
}

export interface StaticBioAudioPageDetail extends StaticBioAudioManifestEntry {
  script: string;
  cues: VoiceHighlightCue[];
}

const VALID_VOICES = new Set<BioVoiceName>(['Kore', 'Puck', 'Charon', 'Zephyr']);
const MANIFEST_LOCAL_CACHE_KEY = 'kyn_static_bio_audio_manifest_v1';

function normalizeVoiceName(raw: unknown): BioVoiceName {
  if (typeof raw === 'string' && VALID_VOICES.has(raw as BioVoiceName)) {
    return raw as BioVoiceName;
  }
  return 'Kore';
}

export function buildStaticAudioId(chapterId: string, pageNumber: number): string {
  const safeChapter = chapterId
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 64);
  const safePage = Math.max(1, Math.min(500, Math.round(pageNumber)));
  return `${safeChapter || 'bio-chapter'}_p${safePage}`.slice(0, 96);
}

function withVersionTag(base: string, versionTag?: string): string {
  if (!versionTag) return base;
  const sep = base.includes('?') ? '&' : '?';
  return `${base}${sep}v=${encodeURIComponent(versionTag)}`;
}

export function resolveStaticAssetUrl(assetPath: string, versionTag?: string): string {
  const normalizedPath = assetPath.startsWith('/') ? assetPath : `/${assetPath}`;
  // Static assets under /assets/biology-audio/ are bundled directly into dist/ & the Capacitor APK
  const base = isNativeApp() ? normalizedPath : resolveApiUrl(normalizedPath);
  return withVersionTag(base, versionTag);
}

export function loadCachedStaticManifest(): Record<string, StaticBioAudioManifestEntry> {
  try {
    const raw = window.localStorage.getItem(MANIFEST_LOCAL_CACHE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return parsed as Record<string, StaticBioAudioManifestEntry>;
    }
  } catch {
    // ignore storage errors
  }
  return {};
}

export function saveCachedStaticManifest(
  map: Record<string, StaticBioAudioManifestEntry>,
): void {
  try {
    window.localStorage.setItem(MANIFEST_LOCAL_CACHE_KEY, JSON.stringify(map));
  } catch {
    // ignore quota errors
  }
}

function parseManifestItems(
  rawItems: unknown,
): Record<string, StaticBioAudioManifestEntry> {
  if (!rawItems || typeof rawItems !== 'object') return {};
  const out: Record<string, StaticBioAudioManifestEntry> = {};
  for (const [key, val] of Object.entries(rawItems as Record<string, unknown>)) {
    if (!val || typeof val !== 'object') continue;
    const r = val as Record<string, unknown>;
    const audioId = String(r.audioId || key).trim();
    const chapterId = String(r.chapterId || '').trim();
    const pageNumber = Number(r.pageNumber) || 0;
    const audioUrl = String(r.audioUrl || '').trim();
    if (!audioId || !chapterId || pageNumber < 1 || !audioUrl) continue;

    out[audioId] = {
      audioId,
      chapterId,
      pageNumber,
      voiceName: normalizeVoiceName(r.voiceName),
      ttsEngine: String(r.ttsEngine || 'Sarvam AI'),
      mimeType: String(r.mimeType || 'audio/mpeg'),
      audioUrl,
      metaUrl: String(r.metaUrl || `/assets/biology-audio/${audioId}.json`),
      durationSec: Number(r.durationSec) || 0,
      fileSizeBytes: Number(r.fileSizeBytes) || 0,
      cuesCount: Number(r.cuesCount) || 0,
      updatedAtIso: String(r.updatedAtIso || ''),
    };
  }
  return out;
}

/**
 * Fetches the static Biology audio manifest directly from /assets/biology-audio/manifest.json
 * (ZERO Firestore reads, works offline/cached & in production CDN!).
 */
export async function fetchStaticBioAudioManifest(): Promise<
  Record<string, StaticBioAudioManifestEntry>
> {
  const staticUrls = [
    resolveStaticAssetUrl('/assets/biology-audio/manifest.json', String(Date.now())),
  ];

  for (const url of staticUrls) {
    try {
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) continue;
      const text = await res.text();
      if (!text || looksLikeHtmlResponse(text)) continue;
      const json = JSON.parse(text) as { items?: unknown };
      const parsed = parseManifestItems(json?.items);
      saveCachedStaticManifest(parsed);
      return parsed;
    } catch {
      // try API fallback
    }
  }

  try {
    const apiRes = await requestApiJson<{ items?: unknown }>('GET', '/api/bio-audio/manifest', {
      timeoutMs: 12000,
    });
    if (apiRes.ok && apiRes.data?.items) {
      const parsed = parseManifestItems(apiRes.data.items);
      saveCachedStaticManifest(parsed);
      return parsed;
    }
  } catch {
    // fallback to local cache
  }

  return loadCachedStaticManifest();
}

/**
 * Fetches the synced script + exact millisecond line cues for a single static Biology page audio.
 */
export async function fetchStaticBioAudioPageDetail(
  entry: StaticBioAudioManifestEntry,
): Promise<StaticBioAudioPageDetail> {
  const assetPath = entry.metaUrl || `/assets/biology-audio/${entry.audioId}.json`;
  const candidates = Array.from(
    new Set([
      resolveStaticAssetUrl(assetPath, entry.updatedAtIso || String(Date.now())),
      withVersionTag(resolveApiUrl(assetPath), entry.updatedAtIso || String(Date.now())),
    ]),
  );

  for (const url of candidates) {
    try {
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) continue;
      const text = await res.text();
      if (!text || looksLikeHtmlResponse(text)) continue;
      const json = JSON.parse(text) as Record<string, unknown>;
      return {
        ...entry,
        script: typeof json.script === 'string' ? json.script : '',
        cues: sanitizeVoiceCuesList(json.cues),
        durationSec: Number(json.durationSec) || entry.durationSec,
        audioUrl:
          typeof json.audioUrl === 'string' && json.audioUrl ? json.audioUrl : entry.audioUrl,
        ttsEngine:
          typeof json.ttsEngine === 'string' && json.ttsEngine ? json.ttsEngine : entry.ttsEngine,
        updatedAtIso:
          typeof json.updatedAtIso === 'string' && json.updatedAtIso
            ? json.updatedAtIso
            : entry.updatedAtIso,
      };
    } catch {
      // try next candidate
    }
  }

  throw new Error(`Could not load audio details for Page ${entry.pageNumber}.`);
}

/**
 * Admin-only: Deletes a saved static Biology page audio from /public/assets/biology-audio/.
 */
export async function deleteStaticBioAudioPage(
  user: User,
  audioId: string,
): Promise<void> {
  const idToken = await user.getIdToken();
  const res = await requestApiJson<{ error?: string }>(
    'DELETE',
    `/api/bio-page-voice/${encodeURIComponent(audioId)}`,
    {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
      timeoutMs: 15000,
    },
  );
  if (!res.ok) {
    throw new Error(res.data?.error || 'Could not remove saved page audio.');
  }
}

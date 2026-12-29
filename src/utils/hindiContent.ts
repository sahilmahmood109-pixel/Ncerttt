import type { Question } from '../types/ncert';
import { resolvePublicAssetUrl } from './assetUrl';
import type { StudyMedium } from './mediumStorage';

export type QuestionPackName = 'botany' | 'zoology' | 'chemistry' | 'physics' | 'pyq';

export interface TranslatedQuestionFields {
  prompt?: string;
  assertion?: string;
  reason?: string;
  options?: string[];
  explanation?: string;
  ncertRef?: string;
}

const questionTranslations = new Map<string, TranslatedQuestionFields>();
const loadedPacks = new Set<string>();
const pendingPacks = new Map<string, Promise<void>>();

let cruxTranslations: Record<string, any> | null = null;
let pagewiseTranslations: Record<string, any> | null = null;
let revisionTranslations: Record<string, any> | null = null;
let detailedBioExplanationsEn: Record<string, string> | null = null;
let detailedBioExplanationsHi: Record<string, string> | null = null;

async function fetchJsonPack(relativePath: string): Promise<Record<string, any> | null> {
  try {
    const url = resolvePublicAssetUrl(relativePath);
    const res = await fetch(url, { cache: 'force-cache' });
    if (!res.ok) return null;
    return (await res.json()) as Record<string, any>;
  } catch {
    return null;
  }
}

export async function loadHindiQuestionPack(pack: QuestionPackName): Promise<boolean> {
  if (loadedPacks.has(pack)) return false;
  let pending = pendingPacks.get(pack);
  if (!pending) {
    pending = (async () => {
      const data = await fetchJsonPack(`/data/hi/questions/${pack}.json`);
      if (data) {
        for (const [id, fields] of Object.entries(data)) {
          if (fields && typeof fields === 'object') {
            questionTranslations.set(id, fields as TranslatedQuestionFields);
          }
        }
        loadedPacks.add(pack);
      }
      pendingPacks.delete(pack);
    })();
    pendingPacks.set(pack, pending);
  }
  await pending;
  return loadedPacks.has(pack);
}

export async function loadAllHindiQuestionPacks(): Promise<void> {
  const packs: QuestionPackName[] = ['botany', 'zoology', 'chemistry', 'physics', 'pyq'];
  await Promise.all(packs.map((p) => loadHindiQuestionPack(p)));
}

export async function loadHindiCruxPack(): Promise<Record<string, any> | null> {
  if (cruxTranslations) return cruxTranslations;
  if (!pendingPacks.has('crux')) {
    pendingPacks.set(
      'crux',
      (async () => {
        const data = await fetchJsonPack('/data/hi/crux.json');
        if (data) cruxTranslations = data;
        pendingPacks.delete('crux');
      })()
    );
  }
  await pendingPacks.get('crux');
  return cruxTranslations;
}

export async function loadHindiPageWisePack(): Promise<Record<string, any> | null> {
  if (pagewiseTranslations) return pagewiseTranslations;
  if (!pendingPacks.has('pagewise')) {
    pendingPacks.set(
      'pagewise',
      (async () => {
        const data = await fetchJsonPack('/data/hi/pagewise-bio.json');
        if (data) pagewiseTranslations = data;
        pendingPacks.delete('pagewise');
      })()
    );
  }
  await pendingPacks.get('pagewise');
  return pagewiseTranslations;
}

export async function loadHindiRevisionPack(): Promise<Record<string, any> | null> {
  if (revisionTranslations) return revisionTranslations;
  if (!pendingPacks.has('revision')) {
    pendingPacks.set(
      'revision',
      (async () => {
        const data = await fetchJsonPack('/data/hi/revision.json');
        if (data) revisionTranslations = data;
        pendingPacks.delete('revision');
      })()
    );
  }
  await pendingPacks.get('revision');
  return revisionTranslations;
}

export function getCachedHindiCruxPack(): Record<string, any> | null {
  return cruxTranslations;
}

export function getCachedHindiPageWisePack(): Record<string, any> | null {
  return pagewiseTranslations;
}

export function getCachedHindiRevisionPack(): Record<string, any> | null {
  return revisionTranslations;
}

export async function loadDetailedBioExplanations(
  lang: 'en' | 'hi'
): Promise<Record<string, string> | null> {
  if (lang === 'en' && detailedBioExplanationsEn) return detailedBioExplanationsEn;
  if (lang === 'hi' && detailedBioExplanationsHi) return detailedBioExplanationsHi;
  const key = lang === 'en' ? 'bio-exp-en' : 'bio-exp-hi';
  if (!pendingPacks.has(key)) {
    pendingPacks.set(
      key,
      (async () => {
        const path =
          lang === 'en'
            ? '/data/bio-detailed-explanations.json'
            : '/data/hi/bio-detailed-explanations.json';
        const data = await fetchJsonPack(path);
        if (data) {
          if (lang === 'en') detailedBioExplanationsEn = data as Record<string, string>;
          else detailedBioExplanationsHi = data as Record<string, string>;
        }
        pendingPacks.delete(key);
      })()
    );
  }
  await pendingPacks.get(key);
  return lang === 'en' ? detailedBioExplanationsEn : detailedBioExplanationsHi;
}

const ON_DEMAND_CACHE_KEY = 'kyn-hi-q-cache-v1';
let onDemandHydrated = false;
const inFlightOnDemandIds = new Set<string>();

function hydrateOnDemandCache(): void {
  if (onDemandHydrated || typeof window === 'undefined') return;
  onDemandHydrated = true;
  try {
    const raw = window.localStorage.getItem(ON_DEMAND_CACHE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Record<string, TranslatedQuestionFields>;
    for (const [id, fields] of Object.entries(parsed)) {
      if (fields && typeof fields === 'object' && !questionTranslations.has(id)) {
        questionTranslations.set(id, fields);
      }
    }
  } catch {
    // ignore storage errors
  }
}

function persistOnDemandEntries(entries: Array<[string, TranslatedQuestionFields]>): void {
  if (typeof window === 'undefined' || entries.length === 0) return;
  try {
    const raw = window.localStorage.getItem(ON_DEMAND_CACHE_KEY);
    const current = raw ? (JSON.parse(raw) as Record<string, TranslatedQuestionFields>) : {};
    for (const [id, fields] of entries) {
      current[id] = fields;
    }
    window.localStorage.setItem(ON_DEMAND_CACHE_KEY, JSON.stringify(current));
  } catch {
    // ignore storage quota errors
  }
}

export async function translateMissingQuestionsOnDemand(
  questions: Question[],
  postFn: (path: string, body: unknown) => Promise<{ translated?: any[] }>
): Promise<boolean> {
  hydrateOnDemandCache();
  const missing = questions
    .filter((q) => !questionTranslations.has(q.id) && !inFlightOnDemandIds.has(q.id))
    .slice(0, 8);
  if (missing.length === 0) return false;

  for (const q of missing) inFlightOnDemandIds.add(q.id);
  try {
    const payload = missing.map((q) => {
      const item: any = { id: q.id, prompt: q.prompt, options: q.options };
      if (q.assertion) item.assertion = q.assertion;
      if (q.reason) item.reason = q.reason;
      if (q.explanation) item.explanation = q.explanation;
      return item;
    });
    const res = await postFn('/api/translate-hindi', { items: payload });
    const list = Array.isArray(res?.translated) ? res.translated : [];
    const saved: Array<[string, TranslatedQuestionFields]> = [];
    for (const t of list) {
      if (t && typeof t.id === 'string' && Array.isArray(t.options)) {
        const { id, ...rest } = t;
        questionTranslations.set(id, rest as TranslatedQuestionFields);
        saved.push([id, rest as TranslatedQuestionFields]);
      }
    }
    persistOnDemandEntries(saved);
    return saved.length > 0;
  } catch {
    return false;
  } finally {
    for (const q of missing) inFlightOnDemandIds.delete(q.id);
  }
}

export function getLocalizedQuestion(q: Question, medium: StudyMedium): Question {
  if (medium !== 'hi') {
    const detailedEn = detailedBioExplanationsEn?.[q.id];
    if (detailedEn) {
      return { ...q, explanation: detailedEn };
    }
    return q;
  }
  hydrateOnDemandCache();
  const detailedHi = detailedBioExplanationsHi?.[q.id];
  const tr = questionTranslations.get(q.id);
  if (!tr) {
    return detailedHi ? { ...q, explanation: detailedHi } : q;
  }
  return {
    ...q,
    prompt: tr.prompt || q.prompt,
    assertion: tr.assertion || q.assertion,
    reason: tr.reason || q.reason,
    options:
      Array.isArray(tr.options) && tr.options.length === q.options.length
        ? tr.options
        : q.options,
    explanation: detailedHi || tr.explanation || q.explanation,
    ncertRef: tr.ncertRef || q.ncertRef,
  };
}

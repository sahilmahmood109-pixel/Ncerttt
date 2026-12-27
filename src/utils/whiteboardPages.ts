import type {
  QuestionWhiteboard,
  WhiteboardBackground,
  WhiteboardPage,
  WhiteboardStroke,
} from '../types/ncert';

export function createWhiteboardPageId(): string {
  return `pg_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

export function createBlankWhiteboardPage(
  bg: WhiteboardBackground = 'grid',
): WhiteboardPage {
  return {
    id: createWhiteboardPageId(),
    bg,
    strokes: [],
  };
}

function cloneStrokes(strokes: WhiteboardStroke[]): WhiteboardStroke[] {
  return strokes.map((s) => ({
    ...s,
    pts: [...s.pts],
  }));
}

/**
 * Normalizes either a legacy single-page QuestionWhiteboard or a multi-page QuestionWhiteboard
 * into a non-empty array of WhiteboardPage objects (no page cap).
 */
export function getWhiteboardPages(
  whiteboard: QuestionWhiteboard | null | undefined,
  defaultBg: WhiteboardBackground = 'grid',
): WhiteboardPage[] {
  if (!whiteboard) {
    return [{ id: 'page-1', bg: defaultBg, strokes: [] }];
  }
  if (Array.isArray(whiteboard.pages) && whiteboard.pages.length > 0) {
    return whiteboard.pages.map((p, idx) => ({
      id: typeof p.id === 'string' && p.id.length > 0 ? p.id : `page-${idx + 1}`,
      bg: p.bg ?? whiteboard.bg ?? defaultBg,
      strokes: Array.isArray(p.strokes) ? cloneStrokes(p.strokes) : [],
    }));
  }
  return [
    {
      id: 'page-1',
      bg: whiteboard.bg ?? defaultBg,
      strokes: Array.isArray(whiteboard.strokes) ? cloneStrokes(whiteboard.strokes) : [],
    },
  ];
}

export function countWhiteboardStrokes(
  whiteboard: QuestionWhiteboard | null | undefined,
): number {
  if (!whiteboard) return 0;
  if (Array.isArray(whiteboard.pages) && whiteboard.pages.length > 0) {
    let total = 0;
    for (const p of whiteboard.pages) {
      if (Array.isArray(p.strokes)) {
        total += p.strokes.length;
      }
    }
    return total;
  }
  return Array.isArray(whiteboard.strokes) ? whiteboard.strokes.length : 0;
}

export function countWhiteboardPages(
  whiteboard: QuestionWhiteboard | null | undefined,
): number {
  if (!whiteboard) return 0;
  if (Array.isArray(whiteboard.pages) && whiteboard.pages.length > 0) {
    return whiteboard.pages.length;
  }
  return Array.isArray(whiteboard.strokes) && whiteboard.strokes.length > 0 ? 1 : 0;
}

export function hasWhiteboardContent(
  whiteboard: QuestionWhiteboard | null | undefined,
): boolean {
  return countWhiteboardStrokes(whiteboard) > 0;
}

/**
 * Picks the best page to display in thumbnail previews: the first page that has drawings,
 * falling back to page 1 so previews never look unexpectedly blank when strokes are on page 2+.
 */
export function getPreviewWhiteboardPage(
  whiteboard: QuestionWhiteboard | null | undefined,
): WhiteboardPage | null {
  if (!whiteboard || !hasWhiteboardContent(whiteboard)) return null;
  const pages = getWhiteboardPages(whiteboard, whiteboard.bg ?? 'plain');
  return pages.find((p) => p.strokes.length > 0) ?? pages[0] ?? null;
}

/**
 * Packages an unlimited array of WhiteboardPage items into a compact QuestionWhiteboard.
 * Returns null if no page has any strokes.
 */
export function buildQuestionWhiteboard(
  pages: WhiteboardPage[],
  activePageIndex: number,
  updatedAt?: string,
): QuestionWhiteboard | null {
  if (!pages.length) return null;
  let totalStrokes = 0;
  for (const p of pages) {
    totalStrokes += p.strokes.length;
  }
  if (totalStrokes === 0) return null;

  const clampedIndex = Math.max(0, Math.min(pages.length - 1, Math.floor(activePageIndex)));
  const clonedPages: WhiteboardPage[] = pages.map((p, idx) => ({
    id: p.id || `page-${idx + 1}`,
    bg: p.bg,
    strokes: cloneStrokes(p.strokes),
  }));

  const firstPage = clonedPages[0];
  return {
    bg: firstPage.bg,
    // Avoid duplicating stroke arrays in memory/storage when `pages` holds the canonical data.
    strokes: clonedPages.length === 1 ? firstPage.strokes : [],
    pages: clonedPages,
    activePageIndex: clampedIndex,
    updatedAt: updatedAt ?? new Date().toISOString(),
  };
}

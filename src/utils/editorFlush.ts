import type { QuestionWhiteboard } from '../types/ncert';

export interface PendingNoteWrite {
  uid: string;
  note: string;
}

export interface PendingWhiteboardWrite {
  uid: string;
  whiteboard: QuestionWhiteboard | null;
}

export async function flushPendingEditorEntries(params: {
  noteEntries: [string, PendingNoteWrite][];
  whiteboardEntries: [string, PendingWhiteboardWrite][];
  hasMistake: (questionId: string) => boolean;
  saveNote: (
    uid: string,
    questionId: string,
    note: string,
    hasMistake: boolean
  ) => Promise<void>;
  saveWhiteboard: (
    uid: string,
    questionId: string,
    whiteboard: QuestionWhiteboard | null
  ) => Promise<void>;
  onError: (err: unknown) => void;
}): Promise<void> {
  const {
    noteEntries,
    whiteboardEntries,
    hasMistake,
    saveNote,
    saveWhiteboard,
    onError,
  } = params;
  if (noteEntries.length === 0 && whiteboardEntries.length === 0) return;

  await Promise.all([
    ...noteEntries.map(([questionId, entry]) =>
      saveNote(entry.uid, questionId, entry.note, hasMistake(questionId)).catch(onError)
    ),
    ...whiteboardEntries.map(([questionId, entry]) =>
      saveWhiteboard(entry.uid, questionId, entry.whiteboard).catch(onError)
    ),
  ]);
}

import { useCallback, useEffect, useRef } from 'react';
import type { User } from 'firebase/auth';
import type { QuestionWhiteboard, UserProgressState } from '../types/ncert';
import {
  flushPendingCloudBuffers,
  upsertNoteInCloud,
  upsertWhiteboardInCloud,
} from '../utils/cloudSync';

import {
  flushPendingEditorEntries,
  type PendingNoteWrite,
  type PendingWhiteboardWrite,
} from '../utils/editorFlush';

export type { PendingNoteWrite, PendingWhiteboardWrite };
export { flushPendingEditorEntries };

interface UseEditorCloudSyncOptions {
  authUser: User | null;
  progressRef: React.MutableRefObject<UserProgressState>;
  runCloudWrite: (fn: (user: User) => Promise<void>) => Promise<void>;
  handleSyncFailure: (err: unknown) => void;
}

export function useEditorCloudSync({
  authUser,
  progressRef,
  runCloudWrite,
  handleSyncFailure,
}: UseEditorCloudSyncOptions) {
  const noteTimersRef = useRef<Record<string, number>>({});
  const whiteboardTimersRef = useRef<Record<string, number>>({});
  const pendingNoteWritesRef = useRef<Record<string, PendingNoteWrite>>({});
  const pendingWhiteboardWritesRef = useRef<Record<string, PendingWhiteboardWrite>>({});

  const clearPendingEditorTimers = useCallback(
    async (opts?: { flush?: boolean }): Promise<void> => {
      const flush = opts?.flush ?? false;
      const noteEntries = Object.entries(pendingNoteWritesRef.current);
      const wbEntries = Object.entries(pendingWhiteboardWritesRef.current);

      for (const timer of Object.values(noteTimersRef.current)) {
        window.clearTimeout(timer);
      }
      noteTimersRef.current = {};
      pendingNoteWritesRef.current = {};

      for (const timer of Object.values(whiteboardTimersRef.current)) {
        window.clearTimeout(timer);
      }
      whiteboardTimersRef.current = {};
      pendingWhiteboardWritesRef.current = {};

      if (!flush) return;

      await flushPendingEditorEntries({
        noteEntries,
        whiteboardEntries: wbEntries,
        hasMistake: (questionId) => Boolean(progressRef.current.mistakes[questionId]),
        saveNote: upsertNoteInCloud,
        saveWhiteboard: upsertWhiteboardInCloud,
        onError: handleSyncFailure,
      });
    },
    [progressRef, handleSyncFailure]
  );

  const prevAuthUidRef = useRef<string | null>(null);
  useEffect(() => {
    const nextUid = authUser?.uid ?? null;
    if (prevAuthUidRef.current && prevAuthUidRef.current !== nextUid) {
      void clearPendingEditorTimers({ flush: true });
    }
    prevAuthUidRef.current = nextUid;
  }, [authUser, clearPendingEditorTimers]);

  useEffect(() => {
    const onVisibilityOrHide = () => {
      if (document.visibilityState === 'hidden') {
        void clearPendingEditorTimers({ flush: true });
        void flushPendingCloudBuffers();
      }
    };
    const onPageHide = () => {
      void clearPendingEditorTimers({ flush: true });
      void flushPendingCloudBuffers();
    };
    document.addEventListener('visibilitychange', onVisibilityOrHide);
    window.addEventListener('pagehide', onPageHide);

    return () => {
      document.removeEventListener('visibilitychange', onVisibilityOrHide);
      window.removeEventListener('pagehide', onPageHide);
      void clearPendingEditorTimers({ flush: true });
      void flushPendingCloudBuffers();
    };
  }, [clearPendingEditorTimers]);

  const scheduleNoteCloudSave = useCallback(
    (targetUid: string, questionId: string, note: string) => {
      if (noteTimersRef.current[questionId]) {
        window.clearTimeout(noteTimersRef.current[questionId]);
      }
      pendingNoteWritesRef.current[questionId] = { uid: targetUid, note };
      noteTimersRef.current[questionId] = window.setTimeout(() => {
        delete noteTimersRef.current[questionId];
        const pending = pendingNoteWritesRef.current[questionId];
        delete pendingNoteWritesRef.current[questionId];
        if (!pending) return;
        const latestHasMistake = Boolean(progressRef.current.mistakes[questionId]);
        void runCloudWrite((user) => {
          if (user.uid !== pending.uid) return Promise.resolve();
          return upsertNoteInCloud(user.uid, questionId, pending.note, latestHasMistake);
        });
      }, 1200);
    },
    [progressRef, runCloudWrite]
  );

  const scheduleWhiteboardCloudSave = useCallback(
    (targetUid: string, questionId: string, whiteboard: QuestionWhiteboard | null) => {
      if (whiteboardTimersRef.current[questionId]) {
        window.clearTimeout(whiteboardTimersRef.current[questionId]);
      }
      pendingWhiteboardWritesRef.current[questionId] = {
        uid: targetUid,
        whiteboard,
      };
      whiteboardTimersRef.current[questionId] = window.setTimeout(() => {
        delete whiteboardTimersRef.current[questionId];
        const pending = pendingWhiteboardWritesRef.current[questionId];
        delete pendingWhiteboardWritesRef.current[questionId];
        if (!pending) return;
        void runCloudWrite((user) => {
          if (user.uid !== pending.uid) return Promise.resolve();
          return upsertWhiteboardInCloud(user.uid, questionId, pending.whiteboard);
        });
      }, 700);
    },
    [runCloudWrite]
  );

  return {
    clearPendingEditorTimers,
    scheduleNoteCloudSave,
    scheduleWhiteboardCloudSave,
  };
}

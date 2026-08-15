"use client";

import { useCallback, useSyncExternalStore } from "react";
import { LESSONS, QUESTS } from "./data";
import type { Discipline, Progress, SessionLog } from "./types";

const STORAGE_KEY = "dragon-style-progress-v1";

const EMPTY: Progress = {
  riderName: "Rider",
  balance: 0,
  completedLessons: [],
  sessions: [],
  claimedQuests: [],
};

type Store = Progress & {
  ready: boolean;
  completeLesson: (slug: string) => number | null;
  logSession: (input: {
    discipline: Discipline;
    spot: string;
    note: string;
  }) => number | null;
};

const listeners = new Set<() => void>();
let memory: Progress = EMPTY;
let clientReady = false;

function emit() {
  for (const listener of listeners) listener();
}

function readStorage(): Progress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Progress;
    return {
      ...EMPTY,
      ...parsed,
      completedLessons: parsed.completedLessons ?? [],
      sessions: parsed.sessions ?? [],
      claimedQuests: parsed.claimedQuests ?? [],
    };
  } catch {
    return EMPTY;
  }
}

function persist(next: Progress) {
  memory = next;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  if (!clientReady) {
    memory = readStorage();
    clientReady = true;
  }
  return memory;
}

function getServerSnapshot() {
  return EMPTY;
}

function withClaimedQuests(progress: Progress): Progress {
  const readyQuests = QUESTS.filter(
    (quest) =>
      !progress.claimedQuests.includes(quest.id) && quest.complete(progress),
  );
  if (readyQuests.length === 0) return progress;
  return {
    ...progress,
    balance:
      progress.balance +
      readyQuests.reduce((sum, quest) => sum + quest.reward, 0),
    claimedQuests: [
      ...progress.claimedQuests,
      ...readyQuests.map((quest) => quest.id),
    ],
  };
}

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  return children;
}

export function useProgress(): Store {
  const progress = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const completeLesson = useCallback((slug: string) => {
    const lesson = LESSONS.find((item) => item.slug === slug);
    const current = getSnapshot();
    if (!lesson || current.completedLessons.includes(slug)) return null;
    persist(
      withClaimedQuests({
        ...current,
        balance: current.balance + lesson.reward,
        completedLessons: [...current.completedLessons, slug],
      }),
    );
    return lesson.reward;
  }, []);

  const logSession = useCallback(
    ({
      discipline,
      spot,
      note,
    }: {
      discipline: Discipline;
      spot: string;
      note: string;
    }) => {
      const trimmed = spot.trim();
      if (!trimmed) return null;
      const current = getSnapshot();
      const session: SessionLog = {
        id: `${Date.now()}`,
        discipline,
        spot: trimmed,
        note: note.trim(),
        at: new Date().toISOString(),
        reward: 25,
      };
      persist(
        withClaimedQuests({
          ...current,
          balance: current.balance + session.reward,
          sessions: [session, ...current.sessions].slice(0, 20),
        }),
      );
      return session.reward;
    },
    [],
  );

  return {
    ...progress,
    ready: clientReady,
    completeLesson,
    logSession,
  };
}

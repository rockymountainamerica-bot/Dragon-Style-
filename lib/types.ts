export type Discipline = "snow" | "skate" | "surf";

export type Lesson = {
  slug: string;
  discipline: Discipline;
  title: string;
  minutes: number;
  reward: number;
  eyebrow: string;
  lede: string;
  beats: string[];
  drill: string;
};

export type Athlete = {
  slug: string;
  name: string;
  discipline: Discipline;
  role: string;
  base: string;
  line: string;
  lessonSlug: string;
};

export type Board = {
  slug: string;
  name: string;
  kind: string;
  funds: string;
  line: string;
  questId: string;
};

export type SessionLog = {
  id: string;
  discipline: Discipline;
  spot: string;
  note: string;
  at: string;
  reward: number;
};

export type Progress = {
  riderName: string;
  balance: number;
  completedLessons: string[];
  sessions: SessionLog[];
  claimedQuests: string[];
};

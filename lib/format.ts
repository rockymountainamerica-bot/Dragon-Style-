import type { Discipline } from "./types";

export const DISCIPLINE_LABEL: Record<Discipline, string> = {
  snow: "Snow",
  skate: "Skate",
  surf: "Surf",
};

export function formatWhen(iso: string) {
  const date = new Date(iso);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

"use client";

import { useState } from "react";
import { QUESTS } from "@/lib/data";
import { DISCIPLINE_LABEL, formatWhen } from "@/lib/format";
import type { Discipline } from "@/lib/types";
import { useProgress } from "@/lib/store";

const SPORTS: Discipline[] = ["snow", "skate", "surf"];

export default function QuestsPage() {
  const { claimedQuests, sessions, logSession } = useProgress();
  const [discipline, setDiscipline] = useState<Discipline>("snow");
  const [spot, setSpot] = useState("");
  const [note, setNote] = useState("");
  const [earned, setEarned] = useState<number | null>(null);

  return (
    <div className="space-y-5">
      <header>
        <p className="eyebrow">Gamification</p>
        <h1 className="monument mt-2">Quests</h1>
        <p className="mt-3 text-[14px] leading-6 text-ice">
          Finish a lesson or log a session. Dragon is earned by going.
        </p>
      </header>

      <ul className="space-y-3">
        {QUESTS.map((quest) => {
          const claimed = claimedQuests.includes(quest.id);
          return (
            <li key={quest.id} className="vessel p-5">
              <p className="eyebrow">{quest.board}</p>
              <h2 className="mt-2 text-[18px] font-semibold">{quest.title}</h2>
              <p className="mt-1 text-[14px] leading-6 text-ice">{quest.detail}</p>
              <p className="mt-3 text-[12px] tracking-[0.12em] text-gold">
                {claimed ? "Claimed" : `${quest.reward} DRG waiting`}
              </p>
            </li>
          );
        })}
      </ul>

      <form
        className="vessel space-y-4 p-5"
        onSubmit={(event) => {
          event.preventDefault();
          const reward = logSession({ discipline, spot, note });
          if (reward) {
            setEarned(reward);
            setSpot("");
            setNote("");
          }
        }}
      >
        <p className="eyebrow">Log a session</p>
        <div className="flex gap-2">
          {SPORTS.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setDiscipline(id)}
              className={`rounded-full border px-3 py-1.5 text-[12px] tracking-[0.08em] ${
                discipline === id
                  ? "border-foam text-foam"
                  : "border-line text-quiet"
              }`}
            >
              {DISCIPLINE_LABEL[id]}
            </button>
          ))}
        </div>
        <label className="block">
          <span className="eyebrow">Spot</span>
          <input
            value={spot}
            onChange={(event) => setSpot(event.target.value)}
            placeholder="Canyons park · 9th East · Ocean Beach"
            className="mt-2 h-11 w-full rounded-xl border border-line bg-ink px-3 text-[15px] text-foam outline-none placeholder:text-quiet"
          />
        </label>
        <label className="block">
          <span className="eyebrow">Note</span>
          <input
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="What the board taught you"
            className="mt-2 h-11 w-full rounded-xl border border-line bg-ink px-3 text-[15px] text-foam outline-none placeholder:text-quiet"
          />
        </label>
        <button
          type="submit"
          className="h-12 w-full rounded-full bg-rust text-[13px] font-semibold tracking-[0.16em] text-foam"
        >
          LOG SESSION · 25 DRG
        </button>
        {earned ? (
          <p className="text-[13px] text-gold">+{earned} DRG on the card.</p>
        ) : null}
      </form>

      {sessions.length > 0 ? (
        <section className="space-y-3">
          <p className="eyebrow">Session book</p>
          {sessions.map((session) => (
            <article key={session.id} className="vessel p-4">
              <p className="text-[16px] font-semibold">{session.spot}</p>
              <p className="mt-1 text-[13px] text-quiet">
                {DISCIPLINE_LABEL[session.discipline]} · {formatWhen(session.at)}
              </p>
              {session.note ? (
                <p className="mt-2 text-[14px] leading-6 text-ice">{session.note}</p>
              ) : null}
            </article>
          ))}
        </section>
      ) : null}
    </div>
  );
}

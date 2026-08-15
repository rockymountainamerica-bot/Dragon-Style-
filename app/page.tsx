"use client";

import Link from "next/link";
import { ATHLETES, LESSONS, QUESTS } from "@/lib/data";
import { DISCIPLINE_LABEL, formatWhen } from "@/lib/format";
import { useProgress } from "@/lib/store";

export default function HomePage() {
  const progress = useProgress();
  const nextLesson =
    LESSONS.find((lesson) => !progress.completedLessons.includes(lesson.slug)) ??
    LESSONS[0];
  const openQuest = QUESTS.find(
    (quest) => !progress.claimedQuests.includes(quest.id),
  );
  const lastSession = progress.sessions[0];

  return (
    <div className="space-y-5">
      <section className="vessel p-5">
        <p className="eyebrow">Rider card</p>
        <div className="mt-4 flex items-end justify-between gap-4">
          <div>
            <h1 className="monument">{progress.riderName}</h1>
            <p className="mt-2 max-w-[16rem] text-[14px] leading-6 text-ice">
              Board sports. Education first. Dragon only when the session was
              real.
            </p>
          </div>
          <div className="text-right">
            <p className="eyebrow text-gold">Earned</p>
            <p className="sigil mt-1 font-mono text-[34px] font-bold leading-none text-gold">
              {progress.balance}
            </p>
          </div>
        </div>
      </section>

      {openQuest ? (
        <Link href="/quests" className="vessel block p-5">
          <p className="eyebrow">Open quest</p>
          <h2 className="mt-3 text-[20px] font-semibold tracking-tight">
            {openQuest.title}
          </h2>
          <p className="mt-1 text-[14px] leading-6 text-ice">{openQuest.detail}</p>
          <p className="mt-4 text-[12px] tracking-[0.12em] text-gold">
            {openQuest.reward} DRG · {openQuest.board}
          </p>
        </Link>
      ) : (
        <section className="vessel p-5">
          <p className="eyebrow">Quests</p>
          <h2 className="mt-3 text-[20px] font-semibold tracking-tight">
            The loop is quiet
          </h2>
          <p className="mt-1 text-[14px] leading-6 text-ice">
            Seeded quests are done. Log another session when the board comes
            out.
          </p>
        </section>
      )}

      <section className="grid grid-cols-3 gap-2">
        {(
          [
            ["snow", "/learn?d=snow"],
            ["skate", "/learn?d=skate"],
            ["surf", "/learn?d=surf"],
          ] as const
        ).map(([id, href]) => (
          <Link key={id} href={href} className="vessel px-3 py-4 text-center">
            <p className="eyebrow">{id}</p>
            <p className="mt-2 text-[15px] font-semibold">
              {DISCIPLINE_LABEL[id]}
            </p>
          </Link>
        ))}
      </section>

      <Link href={`/learn/${nextLesson.slug}`} className="vessel block p-5">
        <p className="eyebrow">Next lesson</p>
        <h2 className="mt-3 text-[20px] font-semibold tracking-tight">
          {nextLesson.title}
        </h2>
        <p className="mt-1 text-[14px] leading-6 text-ice">{nextLesson.lede}</p>
        <p className="mt-4 text-[12px] tracking-[0.12em] text-quiet">
          {nextLesson.minutes} min · {nextLesson.reward} DRG
        </p>
      </Link>

      <section className="vessel p-5">
        <p className="eyebrow">Roster</p>
        <ul className="mt-3 space-y-3">
          {ATHLETES.slice(0, 3).map((athlete) => (
            <li key={athlete.slug}>
              <Link href={`/roster/${athlete.slug}`} className="block">
                <p className="text-[15px] font-semibold">{athlete.name}</p>
                <p className="text-[13px] text-quiet">
                  {athlete.role} · {athlete.base}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {lastSession ? (
        <section className="vessel p-5">
          <p className="eyebrow">Last session</p>
          <p className="mt-3 text-[18px] font-semibold">{lastSession.spot}</p>
          <p className="mt-1 text-[13px] text-quiet">
            {DISCIPLINE_LABEL[lastSession.discipline]} ·{" "}
            {formatWhen(lastSession.at)}
          </p>
        </section>
      ) : null}

      <p className="px-1 pb-2 text-[12px] italic leading-5 text-quiet">
        The mile was real, and it was yours.
      </p>
    </div>
  );
}

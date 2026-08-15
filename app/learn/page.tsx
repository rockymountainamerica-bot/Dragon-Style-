"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { DisciplineMark } from "@/components/Mark";
import { DISCIPLINES, LESSONS } from "@/lib/data";
import { DISCIPLINE_LABEL } from "@/lib/format";
import type { Discipline } from "@/lib/types";
import { useProgress } from "@/lib/store";

function LearnList() {
  const params = useSearchParams();
  const filter = params.get("d") as Discipline | null;
  const { completedLessons } = useProgress();
  const lessons = filter
    ? LESSONS.filter((lesson) => lesson.discipline === filter)
    : LESSONS;

  return (
    <div className="space-y-5">
      <header>
        <p className="eyebrow">Education</p>
        <h1 className="monument mt-2">Learn the board</h1>
        <p className="mt-3 text-[14px] leading-6 text-ice">
          Short lessons. One drill. Dragon when you finish, not when you watch.
        </p>
      </header>

      <div className="flex gap-2">
        <Link
          href="/learn"
          className={`rounded-full border px-3 py-1.5 text-[12px] tracking-[0.08em] ${
            !filter
              ? "border-foam text-foam"
              : "border-line text-quiet"
          }`}
        >
          All
        </Link>
        {DISCIPLINES.map((item) => (
          <Link
            key={item.id}
            href={`/learn?d=${item.id}`}
            className={`rounded-full border px-3 py-1.5 text-[12px] tracking-[0.08em] ${
              filter === item.id
                ? "border-foam text-foam"
                : "border-line text-quiet"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </div>

      <ul className="space-y-3">
        {lessons.map((lesson) => {
          const done = completedLessons.includes(lesson.slug);
          return (
            <li key={lesson.slug}>
              <Link href={`/learn/${lesson.slug}`} className="vessel flex gap-3 p-4">
                <DisciplineMark discipline={lesson.discipline} />
                <div className="min-w-0 flex-1">
                  <p className="eyebrow">
                    {DISCIPLINE_LABEL[lesson.discipline]} · {lesson.minutes} min
                  </p>
                  <h2 className="mt-1 text-[17px] font-semibold tracking-tight">
                    {lesson.title}
                  </h2>
                  <p className="mt-2 text-[12px] tracking-[0.12em] text-quiet">
                    {done ? "Finished" : `${lesson.reward} DRG`}
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function LearnPage() {
  return (
    <Suspense>
      <LearnList />
    </Suspense>
  );
}

"use client";

import Link from "next/link";
import { use, useState } from "react";
import { lessonBySlug } from "@/lib/data";
import { DISCIPLINE_LABEL } from "@/lib/format";
import { useProgress } from "@/lib/store";

export default function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const lesson = lessonBySlug(slug);
  const { completedLessons, completeLesson } = useProgress();
  const [earned, setEarned] = useState<number | null>(null);

  if (!lesson) {
    return (
      <div className="space-y-4">
        <p className="eyebrow">Lesson</p>
        <h1 className="monument">Not in the book</h1>
        <Link href="/learn" className="text-[14px] text-ice underline">
          Back to learn
        </Link>
      </div>
    );
  }

  const done = completedLessons.includes(lesson.slug);

  return (
    <article className="space-y-5">
      <header>
        <p className="eyebrow">{lesson.eyebrow}</p>
        <h1 className="monument mt-2">{lesson.title}</h1>
        <p className="mt-3 text-[15px] leading-7 text-ice">{lesson.lede}</p>
      </header>

      <ol className="vessel space-y-4 p-5">
        {lesson.beats.map((beat, index) => (
          <li key={beat} className="flex gap-3">
            <span className="font-mono text-[12px] text-quiet">
              {String(index + 1).padStart(2, "0")}
            </span>
            <p className="text-[15px] leading-6">{beat}</p>
          </li>
        ))}
      </ol>

      <section className="vessel p-5">
        <p className="eyebrow">Drill</p>
        <p className="mt-3 text-[15px] leading-6">{lesson.drill}</p>
      </section>

      {done ? (
        <p className="text-[14px] text-gold">
          Finished. {lesson.reward} DRG already on the card
          {earned ? ` · +${earned} this pass` : ""}.
        </p>
      ) : (
        <button
          type="button"
          onClick={() => {
            const reward = completeLesson(lesson.slug);
            if (reward) setEarned(reward);
          }}
          className="h-12 w-full rounded-full bg-rust text-[13px] font-semibold tracking-[0.16em] text-foam"
        >
          MARK FINISHED · {lesson.reward} DRG
        </button>
      )}

      <p className="text-[12px] text-quiet">
        {DISCIPLINE_LABEL[lesson.discipline]} · the board keeps the score
      </p>
    </article>
  );
}

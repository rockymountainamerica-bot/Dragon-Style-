import Link from "next/link";
import { notFound } from "next/navigation";
import { athleteBySlug, ATHLETES } from "@/lib/data";
import { DISCIPLINE_LABEL } from "@/lib/format";

export function generateStaticParams() {
  return ATHLETES.map((athlete) => ({ slug: athlete.slug }));
}

export default async function AthletePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const athlete = athleteBySlug(slug);
  if (!athlete) notFound();

  return (
    <article className="space-y-5">
      <header>
        <p className="eyebrow">
          {DISCIPLINE_LABEL[athlete.discipline]} · {athlete.base}
        </p>
        <h1 className="monument mt-2">{athlete.name}</h1>
        <p className="mt-2 text-[14px] text-quiet">{athlete.role}</p>
      </header>
      <section className="vessel p-5">
        <p className="text-[16px] leading-7">{athlete.line}</p>
      </section>
      <Link
        href={`/learn/${athlete.lessonSlug}`}
        className="flex h-12 items-center justify-center rounded-full bg-rust text-[13px] font-semibold tracking-[0.16em] text-foam"
      >
        OPEN THEIR LESSON
      </Link>
    </article>
  );
}

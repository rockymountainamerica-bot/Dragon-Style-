import Link from "next/link";
import { DisciplineMark } from "@/components/Mark";
import { ATHLETES } from "@/lib/data";
import { DISCIPLINE_LABEL } from "@/lib/format";

export default function RosterPage() {
  return (
    <div className="space-y-5">
      <header>
        <p className="eyebrow">Representation</p>
        <h1 className="monument mt-2">Roster</h1>
        <p className="mt-3 text-[14px] leading-6 text-ice">
          Riders who teach. The work is the clip. The lesson is the product.
        </p>
      </header>
      <ul className="space-y-3">
        {ATHLETES.map((athlete) => (
          <li key={athlete.slug}>
            <Link href={`/roster/${athlete.slug}`} className="vessel flex gap-3 p-4">
              <DisciplineMark discipline={athlete.discipline} />
              <div>
                <p className="eyebrow">
                  {DISCIPLINE_LABEL[athlete.discipline]} · {athlete.base}
                </p>
                <h2 className="mt-1 text-[18px] font-semibold">{athlete.name}</h2>
                <p className="mt-1 text-[13px] text-quiet">{athlete.role}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

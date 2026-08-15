import Link from "next/link";
import { BOARDS } from "@/lib/data";

export default function BoardsPage() {
  return (
    <div className="space-y-5">
      <header>
        <p className="eyebrow">Sponsorship</p>
        <h1 className="monument mt-2">Boards</h1>
        <p className="mt-3 text-[14px] leading-6 text-ice">
          Brands fund quests. They do not buy Dragon. The rider still has to go.
        </p>
      </header>
      <ul className="space-y-3">
        {BOARDS.map((board) => (
          <li key={board.slug} className="vessel p-5">
            <p className="eyebrow">{board.kind}</p>
            <h2 className="mt-2 text-[20px] font-semibold">{board.name}</h2>
            <p className="mt-2 text-[15px] leading-6 text-ice">{board.line}</p>
            <p className="mt-4 text-[12px] tracking-[0.12em] text-gold">
              {board.funds}
            </p>
            <Link
              href="/quests"
              className="mt-4 inline-block text-[13px] text-foam underline decoration-line underline-offset-4"
            >
              See the quest
            </Link>
          </li>
        ))}
      </ul>
      <p className="px-1 text-[12px] italic leading-5 text-quiet">
        No cash-in. No logo on a rail nobody stood on.
      </p>
    </div>
  );
}

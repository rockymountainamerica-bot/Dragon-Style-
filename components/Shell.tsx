"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useProgress } from "@/lib/store";

const TABS = [
  { href: "/", label: "Home" },
  { href: "/learn", label: "Learn" },
  { href: "/quests", label: "Quests" },
  { href: "/roster", label: "Roster" },
  { href: "/boards", label: "Boards" },
] as const;

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { balance } = useProgress();

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-ink">
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-ink/80 px-5 py-3 backdrop-blur-md">
        <Link href="/" className="tracking-[0.22em] text-[11px] font-semibold text-foam">
          DRAGON STYLE
        </Link>
        <p className="font-mono text-[13px] text-gold">
          {balance} <span className="text-[10px] tracking-[0.16em]">DRG</span>
        </p>
      </header>
      <main className="flex-1 px-5 pb-28 pt-5">{children}</main>
      <nav className="fixed bottom-0 left-1/2 z-20 w-full max-w-[430px] -translate-x-1/2 border-t border-line bg-ink/92 px-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-md">
        <ul className="grid grid-cols-5">
          {TABS.map((tab) => {
            const active = isActive(pathname, tab.href);
            return (
              <li key={tab.href}>
                <Link
                  href={tab.href}
                  className={`flex h-11 items-center justify-center text-[11px] tracking-[0.12em] ${
                    active ? "text-foam" : "text-quiet"
                  }`}
                >
                  {tab.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

export function DisciplineMark({
  discipline,
}: {
  discipline: "snow" | "skate" | "surf";
}) {
  const glyph = { snow: "△", skate: "□", surf: "○" }[discipline];
  return (
    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-line text-[12px] text-ice">
      {glyph}
    </span>
  );
}

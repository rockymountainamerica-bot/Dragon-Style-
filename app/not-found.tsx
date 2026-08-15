import Link from "next/link";

export default function NotFound() {
  return (
    <div className="space-y-4">
      <p className="eyebrow">Off the map</p>
      <h1 className="monument">This line is not in the book</h1>
      <Link href="/" className="inline-block text-[14px] text-ice underline">
        Back to the rider card
      </Link>
    </div>
  );
}

import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-3 font-semibold tracking-tight">
      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-sm text-white">FC</span>
      <span className="text-base">FlowCapture</span>
    </Link>
  );
}

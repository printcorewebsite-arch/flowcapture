import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-3 font-semibold tracking-tight text-slate-950 transition-opacity hover:opacity-90">
      <span className="relative flex h-10 w-10 items-center justify-center rounded-[16px] border border-slate-200/80 bg-white text-sm text-slate-950 shadow-[0_10px_24px_rgba(15,23,42,0.06)]">
        <span className="absolute inset-[1px] rounded-[15px] bg-[linear-gradient(180deg,#ffffff_0%,#f8f5ef_100%)]" />
        <span className="relative text-[0.95rem] font-semibold tracking-[-0.04em]">F</span>
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[1.05rem] font-semibold tracking-[-0.03em]">FlowCapture</span>
        <span className="mt-1 text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500">Tunnel de conversion</span>
      </span>
    </Link>
  );
}

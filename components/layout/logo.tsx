import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-3 font-semibold tracking-tight text-slate-950 transition-opacity hover:opacity-90">
      <span className="relative flex h-10 w-10 items-center justify-center rounded-[18px] bg-primary text-sm text-white shadow-[0_10px_24px_rgba(13,76,136,0.18)]">
        <span className="absolute inset-[1px] rounded-[17px] border border-white/15" />
        <span className="relative">FC</span>
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[1.02rem] font-semibold tracking-tight">FlowCapture</span>
        <span className="mt-1 text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500">Qualification SaaS</span>
      </span>
    </Link>
  );
}

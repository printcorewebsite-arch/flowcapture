import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-3 text-slate-950 transition-opacity hover:opacity-90">
      <span className="relative h-10 w-3 overflow-hidden rounded-full bg-[linear-gradient(180deg,#0f5d9f_0%,#0b4f89_100%)] shadow-[0_10px_22px_rgba(13,76,136,0.2)]">
        <span className="absolute inset-x-0 top-0 h-1/2 bg-white/14" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[1.15rem] font-semibold tracking-[-0.06em] text-slate-950">
          Flow<span className="text-primary">Capture</span>
        </span>
        <span className="mt-1 text-[11px] font-medium uppercase tracking-[0.2em] text-slate-500">Tunnel de conversion</span>
      </span>
    </Link>
  );
}

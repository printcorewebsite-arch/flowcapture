import Link from "next/link";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";

export function MarketingNavbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-background/95 backdrop-blur">
      <div className="container flex h-[72px] items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 lg:flex">
          <Link className="transition-colors hover:text-slate-950" href="#proof">Preuves</Link>
          <Link className="transition-colors hover:text-slate-950" href="#how-it-works">Comment ca marche</Link>
          <Link className="transition-colors hover:text-slate-950" href="#difference">Pourquoi FlowCapture</Link>
          <Link className="transition-colors hover:text-slate-950" href="#pricing">Tarifs</Link>
          <Link className="transition-colors hover:text-slate-950" href="#final-cta">Commencer</Link>
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <Button variant="ghost" className="hidden sm:inline-flex" asChild>
            <Link href="/sign-in">Connexion</Link>
          </Button>
          <Button className="px-5 sm:px-6" asChild>
            <Link href="/sign-up">Creer mon tunnel gratuitement</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

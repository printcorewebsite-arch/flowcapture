import Link from "next/link";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";

export function MarketingNavbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/40 bg-background/90 backdrop-blur">
      <div className="container flex h-20 items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
          <Link href="#proof">Preuve</Link>
          <Link href="#how-it-works">Comment ca marche</Link>
          <Link href="#difference">Pourquoi FlowCapture</Link>
          <Link href="#pricing">Pricing</Link>
          <Link href="#final-cta">Essayer</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Button variant="ghost" asChild>
            <Link href="/sign-in">Connexion</Link>
          </Button>
          <Button asChild>
            <Link href="/sign-up">Creer mon tunnel gratuitement</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

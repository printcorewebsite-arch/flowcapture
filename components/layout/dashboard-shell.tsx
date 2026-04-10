import Link from "next/link";
import { CreditCard, FileStack, LayoutDashboard, LogOut, Plus, Settings } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { requireUser } from "@/lib/auth";

const items = [
  { href: "/dashboard", label: "Vue d'ensemble", icon: LayoutDashboard },
  { href: "/dashboard/forms/new", label: "Nouveau formulaire", icon: Plus },
  { href: "/dashboard/submissions", label: "Leads", icon: FileStack },
  { href: "/dashboard/billing", label: "Abonnement", icon: CreditCard },
  { href: "/dashboard/settings", label: "Parametres", icon: Settings },
];

export async function DashboardShell({ children }: { children: React.ReactNode }) {
  const user = await requireUser();

  return (
    <div className="min-h-screen bg-[#fcfaf7]">
      <div className="mx-auto grid min-h-screen max-w-[1440px] gap-6 px-4 py-4 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="rounded-[32px] border bg-white p-5 shadow-soft">
          <div className="flex items-center justify-between lg:block">
            <Logo />
            <div className="mt-6 hidden lg:block">
              <p className="text-sm text-muted-foreground">Connecte en tant que</p>
              <p className="mt-1 font-medium">{user?.email}</p>
            </div>
          </div>

          <nav className="mt-8 space-y-2">
            {items.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 rounded-[28px] bg-primary p-5 text-white">
            <p className="text-sm opacity-80">Upgrade Business</p>
            <p className="mt-2 text-lg font-semibold">Ajoutez des membres equipe et plus de volume.</p>
            <Button className="mt-4 w-full bg-white text-primary hover:bg-white/90" asChild>
              <Link href="/dashboard/billing">Voir les plans</Link>
            </Button>
          </div>

          <form action="/api/logout" method="post" className="mt-4">
            <Button type="submit" variant="outline" className="w-full">
              <LogOut className="mr-2 h-4 w-4" />
              Se deconnecter
            </Button>
          </form>
        </aside>

        <main className="space-y-6">{children}</main>
      </div>
    </div>
  );
}

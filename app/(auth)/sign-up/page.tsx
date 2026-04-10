import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/layout/logo";

export default async function SignUpPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#fcfaf7] px-4 py-16">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <Logo />
          <CardTitle className="pt-6 text-3xl">Creer FlowCapture</CardTitle>
        </CardHeader>
        <CardContent>
          {params.error ? <p className="mb-4 text-sm text-red-600">Impossible de creer le compte avec ces informations.</p> : null}
          <form action="/api/register" method="post" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium">Nom</label>
                <Input name="name" required />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Nom du workspace</label>
                <Input name="workspaceName" required />
              </div>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium">Email</label>
              <Input name="email" type="email" required />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium">Mot de passe</label>
              <Input name="password" type="password" required minLength={8} />
            </div>
            <Button className="w-full">Creer mon compte</Button>
          </form>
          <p className="mt-6 text-sm text-muted-foreground">
            Deja inscrit ?{" "}
            <Link href="/sign-in" className="font-medium text-primary">
              Se connecter
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

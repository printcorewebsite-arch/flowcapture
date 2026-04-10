import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/layout/logo";

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#fcfaf7] px-4 py-16">
      <Card className="w-full max-w-md">
        <CardHeader>
          <Logo />
          <CardTitle className="pt-6 text-3xl">Connexion</CardTitle>
        </CardHeader>
        <CardContent>
          {params.error ? <p className="mb-4 text-sm text-red-600">Email ou mot de passe invalide.</p> : null}
          <form action="/api/login" method="post" className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium">Email</label>
              <Input name="email" type="email" required />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium">Mot de passe</label>
              <Input name="password" type="password" required />
            </div>
            <Button className="w-full">Se connecter</Button>
          </form>
          <p className="mt-6 text-sm text-muted-foreground">
            Pas encore de compte ?{" "}
            <Link href="/sign-up" className="font-medium text-primary">
              Creer un workspace
            </Link>
          </p>
          <p className="mt-3 text-xs text-muted-foreground">Compte demo seed: founder@flowcapture.app / password123</p>
        </CardContent>
      </Card>
    </div>
  );
}

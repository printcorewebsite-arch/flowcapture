import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentWorkspace } from "@/lib/data";

export default async function SettingsPage() {
  const workspace = await getCurrentWorkspace();

  return (
    <div className="space-y-6 py-2">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Settings</CardTitle>
          <p className="text-sm text-muted-foreground">Workspace, membres et configuration generale.</p>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[24px] border p-5">
            <p className="text-sm text-muted-foreground">Workspace</p>
            <p className="mt-2 font-semibold">{workspace.name}</p>
            <p className="mt-2 text-sm text-muted-foreground">Slug: {workspace.slug}</p>
          </div>
          <div className="rounded-[24px] border p-5">
            <p className="text-sm text-muted-foreground">Membres</p>
            <p className="mt-2 font-semibold">{workspace.memberships.length}</p>
            <p className="mt-2 text-sm text-muted-foreground">Modele de permissions simple: OWNER, ADMIN, MEMBER.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

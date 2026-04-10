import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";

export async function getCurrentWorkspace() {
  const user = await requireUser();

  if (!user?.workspaceId) {
    redirect("/sign-in");
  }

  const workspace = await prisma.workspace.findUnique({
    where: { id: user.workspaceId },
    include: {
      memberships: {
        include: {
          user: true,
        },
      },
    },
  });

  if (!workspace) {
    redirect("/sign-in");
  }

  return workspace;
}

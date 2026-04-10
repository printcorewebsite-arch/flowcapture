import { prisma } from "@/lib/prisma";
import { getAppUrl } from "@/lib/env";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const appUrl = getAppUrl() || new URL(request.url).origin;

  const form = await prisma.form.findUnique({
    where: { slug },
    select: {
      slug: true,
      embedEnabled: true,
    },
  });

  if (!form || !form.embedEnabled) {
    return new Response("console.error('FlowCapture embed unavailable');", {
      headers: { "Content-Type": "application/javascript" },
    });
  }

  const js = `
    (function () {
      var script = document.currentScript;
      var target = script && script.parentElement ? script.parentElement : document.body;
      var iframe = document.createElement('iframe');
      iframe.src = '${appUrl}/f/${slug}';
      iframe.style.width = '100%';
      iframe.style.minHeight = '720px';
      iframe.style.border = '0';
      iframe.style.borderRadius = '24px';
      iframe.loading = 'lazy';
      target.appendChild(iframe);
    })();
  `;

  return new Response(js, {
    headers: {
      "Content-Type": "application/javascript",
    },
  });
}

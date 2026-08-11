import { NextResponse } from "next/server";
import { getQrEntry, getRedirectUrl } from "@/lib/qr";
import { isValidSlug } from "@/lib/validation";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const noStoreHeaders = {
  "Cache-Control": "no-store, no-cache, must-revalidate",
  Pragma: "no-cache",
  Expires: "0",
};

interface QrRouteContext {
  params: Promise<{
    slug: string;
  }>;
}

function htmlResponse(title: string, message: string, status: number) {
  return new NextResponse(
    `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title}</title>
    <style>
      body {
        margin: 0;
        min-height: 100vh;
        display: grid;
        place-items: center;
        font-family: Arial, sans-serif;
        color: #171717;
        background: #f7f7f5;
      }
      main {
        width: min(420px, calc(100% - 32px));
        border: 1px solid #e5e5e5;
        border-radius: 8px;
        padding: 28px;
        background: #ffffff;
      }
      h1 {
        margin: 0 0 10px;
        font-size: 22px;
      }
      p {
        margin: 0;
        color: #525252;
        line-height: 1.6;
      }
    </style>
  </head>
  <body>
    <main>
      <h1>${title}</h1>
      <p>${message}</p>
    </main>
  </body>
</html>`,
    {
      status,
      headers: {
        ...noStoreHeaders,
        "Content-Type": "text/html; charset=utf-8",
      },
    },
  );
}

export async function GET(_request: Request, { params }: QrRouteContext) {
  const { slug } = await params;

  if (!isValidSlug(slug)) {
    return htmlResponse("QR code not found", "This QR code does not exist.", 404);
  }

  const entry = getQrEntry(slug);

  if (!entry) {
    return htmlResponse("QR code not found", "This QR code does not exist.", 404);
  }

  if (!entry.enabled) {
    return htmlResponse(
      "QR code unavailable",
      "This QR code is currently unavailable.",
      410,
    );
  }

  const redirectUrl = getRedirectUrl(slug);

  if (!redirectUrl) {
    return htmlResponse(
      "QR code unavailable",
      "This QR code does not have a valid destination.",
      500,
    );
  }

  return NextResponse.redirect(redirectUrl, {
    status: 307,
    headers: noStoreHeaders,
  });
}

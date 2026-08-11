import QRCode from "qrcode";
import { qrLinks } from "@/config/qr-links";
import { getQrUrl } from "@/lib/urls";
import { parseSafeUrl, validateQrLinks } from "@/lib/validation";

export const validatedQrLinks = validateQrLinks(qrLinks);

export type QRSlug = keyof typeof validatedQrLinks & string;

export function getQrEntries() {
  return Object.entries(validatedQrLinks).map(([slug, link]) => ({
    slug,
    ...link,
  }));
}

export function getQrEntry(slug: string) {
  return validatedQrLinks[slug as QRSlug];
}

export function getRedirectUrl(slug: string) {
  const link = getQrEntry(slug);

  if (!link || !link.enabled) {
    return null;
  }

  return parseSafeUrl(link.destination)?.toString() ?? null;
}

export async function renderQrSvg(slug: string) {
  return QRCode.toString(getQrUrl(slug), {
    type: "svg",
    errorCorrectionLevel: "H",
    margin: 4,
    color: {
      dark: "#000000",
      light: "#ffffff",
    },
  });
}

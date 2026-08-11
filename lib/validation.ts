import type { QRLink } from "@/config/qr-links";

const slugPattern = /^[a-z0-9-]+$/;
const allowedProtocols = new Set(["http:", "https:"]);

export function isValidSlug(slug: string) {
  return slugPattern.test(slug);
}

export function parseSafeUrl(value: string) {
  try {
    const parsed = new URL(value);
    return allowedProtocols.has(parsed.protocol) ? parsed : null;
  } catch {
    return null;
  }
}

export function assertSafeUrl(value: string, label: string) {
  if (!value.trim()) {
    throw new Error(`${label} cannot be empty.`);
  }

  const parsed = parseSafeUrl(value);

  if (!parsed) {
    throw new Error(`${label} must be a valid http or https URL.`);
  }

  return parsed.toString();
}

export function validateQrLinks<T extends Record<string, QRLink>>(links: T) {
  for (const [slug, link] of Object.entries(links)) {
    if (!isValidSlug(slug)) {
      throw new Error(
        `Invalid QR slug "${slug}". Use only lowercase letters, numbers, and hyphens.`,
      );
    }

    if (!link.name.trim()) {
      throw new Error(`QR "${slug}" must have a non-empty name.`);
    }

    assertSafeUrl(link.destination, `QR "${slug}" destination`);

    if (link.fallback) {
      assertSafeUrl(link.fallback, `QR "${slug}" fallback`);
    }
  }

  return links;
}

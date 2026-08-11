const localhostPattern = /^(localhost|127\.0\.0\.1|\[::1\])$/;

export function getAppBaseUrl() {
  const configuredUrl = process.env.NEXT_PUBLIC_APP_URL?.trim();

  if (!configuredUrl) {
    return "http://localhost:3000";
  }

  return configuredUrl.replace(/\/+$/, "");
}

export function getQrUrl(slug: string) {
  return `${getAppBaseUrl()}/q/${slug}`;
}

export function isDevelopmentQrHost(url: string) {
  try {
    const parsed = new URL(url);

    return (
      parsed.protocol === "http:" ||
      localhostPattern.test(parsed.hostname) ||
      parsed.hostname.endsWith(".localhost") ||
      parsed.hostname.endsWith(".vercel.app")
    );
  } catch {
    return true;
  }
}

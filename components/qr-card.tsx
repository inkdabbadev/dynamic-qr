import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { DownloadQrButton } from "@/components/download-qr-button";
import { renderQrSvg } from "@/lib/qr";
import { getQrUrl, isDevelopmentQrHost } from "@/lib/urls";

interface QrCardProps {
  slug: string;
  name: string;
  destination: string;
  enabled: boolean;
  description?: string;
  fallback?: string;
}

export async function QrCard({
  slug,
  name,
  destination,
  enabled,
  description,
  fallback,
}: QrCardProps) {
  const qrUrl = getQrUrl(slug);
  const qrSvg = await renderQrSvg(slug);
  const showDomainWarning = isDevelopmentQrHost(qrUrl);

  return (
    <article className="rounded-lg border border-neutral-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="truncate text-lg font-semibold text-neutral-950">{name}</h2>
          {description ? (
            <p className="mt-1 line-clamp-2 text-sm text-neutral-600">{description}</p>
          ) : null}
        </div>
        <span
          className={`shrink-0 rounded-full border px-2.5 py-1 text-xs font-semibold ${
            enabled
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-amber-200 bg-amber-50 text-amber-800"
          }`}
        >
          {enabled ? "Active" : "Disabled"}
        </span>
      </div>

      <Link
        href={`/qr/${slug}`}
        className="qr-svg mx-auto mt-5 block w-full max-w-64 rounded-lg border border-neutral-200 bg-white p-4 transition hover:border-neutral-400"
        aria-label={`Open preview for ${name}`}
        dangerouslySetInnerHTML={{ __html: qrSvg }}
      />

      {showDomainWarning ? (
        <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm font-medium text-amber-900">
          Development URL detected. Do not print this QR permanently. Configure your
          production domain before printing.
        </p>
      ) : null}

      <dl className="mt-5 space-y-4 text-sm">
        <div>
          <dt className="font-semibold text-neutral-950">Permanent URL</dt>
          <dd className="mt-1 break-all font-mono text-neutral-600">{qrUrl}</dd>
        </div>
        <div>
          <dt className="font-semibold text-neutral-950">Current Destination</dt>
          <dd className="mt-1 break-all text-neutral-600">{destination}</dd>
        </div>
        {fallback ? (
          <div>
            <dt className="font-semibold text-neutral-950">Fallback</dt>
            <dd className="mt-1 break-all text-neutral-600">{fallback}</dd>
          </div>
        ) : null}
      </dl>

      <p className="mt-4 text-xs font-medium text-neutral-500">
        Export size: 5.5 cm x 6.5 cm
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        <DownloadQrButton slug={slug} qrUrl={qrUrl} format="png" />
        <DownloadQrButton slug={slug} qrUrl={qrUrl} format="svg" />
        <CopyButton value={qrUrl} />
        <a
          href={`/q/${slug}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-neutral-950 px-3 text-sm font-medium text-white transition hover:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:ring-offset-2"
        >
          <ExternalLink aria-hidden="true" className="size-4" />
          Test Redirect
        </a>
      </div>
    </article>
  );
}

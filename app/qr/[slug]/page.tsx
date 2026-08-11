import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { notFound } from "next/navigation";
import { CopyButton } from "@/components/copy-button";
import { DownloadQrButton } from "@/components/download-qr-button";
import { getQrEntries, getQrEntry, renderQrSvg } from "@/lib/qr";
import { getQrUrl, isDevelopmentQrHost } from "@/lib/urls";
import { isValidSlug } from "@/lib/validation";

interface QrPreviewPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return getQrEntries().map((entry) => ({
    slug: entry.slug,
  }));
}

export async function generateMetadata({ params }: QrPreviewPageProps) {
  const { slug } = await params;
  const entry = getQrEntry(slug);

  return {
    title: entry ? `${entry.name} QR` : "QR Not Found",
  };
}

export default async function QrPreviewPage({ params }: QrPreviewPageProps) {
  const { slug } = await params;

  if (!isValidSlug(slug)) {
    notFound();
  }

  const entry = getQrEntry(slug);

  if (!entry) {
    notFound();
  }

  const qrUrl = getQrUrl(slug);
  const qrSvg = await renderQrSvg(slug);
  const showDomainWarning = isDevelopmentQrHost(qrUrl);

  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-5 py-8 sm:px-8">
      <Link
        href="/"
        className="inline-flex h-10 items-center gap-2 rounded-lg border border-neutral-300 bg-white px-3 text-sm font-medium text-neutral-900 transition hover:border-neutral-950 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:ring-offset-2"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        All QR Codes
      </Link>

      <section className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-4xl font-semibold text-neutral-950">{entry.name}</h1>
            <span
              className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${
                entry.enabled
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                  : "border-amber-200 bg-amber-50 text-amber-800"
              }`}
            >
              {entry.enabled ? "Active" : "Disabled"}
            </span>
          </div>
          {entry.description ? (
            <p className="mt-3 max-w-2xl text-lg leading-8 text-neutral-600">
              {entry.description}
            </p>
          ) : null}

          {showDomainWarning ? (
            <p className="mt-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900">
              Development URL detected. Do not print this QR permanently.
              Configure your production domain before printing.
            </p>
          ) : null}

          <dl className="mt-8 grid gap-5 text-sm">
            <div className="rounded-lg border border-neutral-200 bg-white p-4">
              <dt className="font-semibold text-neutral-950">Permanent URL</dt>
              <dd className="mt-2 break-all font-mono text-neutral-600">{qrUrl}</dd>
            </div>
            <div className="rounded-lg border border-neutral-200 bg-white p-4">
              <dt className="font-semibold text-neutral-950">Current Destination</dt>
              <dd className="mt-2 break-all text-neutral-600">{entry.destination}</dd>
            </div>
            {entry.fallback ? (
              <div className="rounded-lg border border-neutral-200 bg-white p-4">
                <dt className="font-semibold text-neutral-950">Fallback</dt>
                <dd className="mt-2 break-all text-neutral-600">{entry.fallback}</dd>
              </div>
            ) : null}
          </dl>

          <p className="mt-5 text-sm font-medium text-neutral-500">
            Export size: 5.5 cm x 6.5 cm
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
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
        </div>

        <div className="qr-svg rounded-lg border border-neutral-200 bg-white p-6 shadow-sm">
          <div dangerouslySetInnerHTML={{ __html: qrSvg }} />
        </div>
      </section>
    </main>
  );
}

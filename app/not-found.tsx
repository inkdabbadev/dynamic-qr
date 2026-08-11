import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-5">
      <section className="w-full max-w-md rounded-lg border border-neutral-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-neutral-500">
          Not Found
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-neutral-950">
          This QR code does not exist.
        </h1>
        <p className="mt-3 text-neutral-600">
          Check the slug in the URL or add it to the source configuration.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex h-10 items-center justify-center rounded-lg bg-neutral-950 px-4 text-sm font-medium text-white transition hover:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:ring-offset-2"
        >
          View QR Codes
        </Link>
      </section>
    </main>
  );
}

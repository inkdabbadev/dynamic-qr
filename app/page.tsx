import { Database, GitBranch } from "lucide-react";
import { QrCard } from "@/components/qr-card";
import { getQrEntries } from "@/lib/qr";

export default function Home() {
  const entries = getQrEntries();

  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-5 py-10 sm:px-8 lg:px-10">
      <header className="flex flex-col gap-7 border-b border-neutral-200 pb-10 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Dynamic QR
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-neutral-950 sm:text-5xl">
            Permanent links. Changeable destinations.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-neutral-600">
            Generate QR codes once and update where they point by changing a
            single source-controlled configuration file.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex h-9 items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 text-sm font-semibold text-neutral-800">
            <Database aria-hidden="true" className="size-4" />
            No Database
          </span>
          <span className="inline-flex h-9 items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 text-sm font-semibold text-neutral-800">
            <GitBranch aria-hidden="true" className="size-4" />
            Git-controlled
          </span>
        </div>
      </header>

      <section className="grid gap-5 py-8 sm:grid-cols-2 xl:grid-cols-3">
        {entries.map((entry) => (
          <QrCard key={entry.slug} {...entry} />
        ))}
      </section>
    </main>
  );
}

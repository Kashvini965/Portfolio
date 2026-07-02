import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-mesh-light px-6 py-20 text-ink dark:bg-mesh-dark dark:text-white">
      <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-start justify-center">
        <p className="font-button text-sm font-semibold uppercase tracking-[0.24em] text-cornflower">
          404
        </p>
        <h1 className="mt-5 font-display text-5xl font-bold sm:text-7xl">
          This page drifted out of frame.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-muted dark:text-slate-300">
          The portfolio section you are looking for is not available. Head back home to explore
          Kashvini&apos;s AI, data science, and full stack work.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-3 font-button text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 dark:bg-white dark:text-ink"
        >
          <ArrowLeft size={18} />
          Back to portfolio
        </Link>
      </div>
    </main>
  );
}

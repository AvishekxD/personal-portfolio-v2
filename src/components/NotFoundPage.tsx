import { m } from "framer-motion";
import { ArrowLeft } from "lucide-react";

const EASE_EXPO = [0.16, 1, 0.36, 1] as const;

interface NotFoundPageProps {
  pathname: string;
}

export function NotFoundPage({ pathname }: NotFoundPageProps) {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-bg px-5 text-center text-ink">
      <div
        aria-hidden="true"
        className="ambient-dots pointer-events-none absolute inset-0 opacity-80"
      />

      <m.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE_EXPO }}
        className="relative z-10 w-full max-w-[440px]"
      >
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
          Error
        </p>

        <h1 className="mt-2 font-mono text-6xl font-bold tracking-tight text-ink sm:text-7xl">
          404
        </h1>

        <p className="mt-3 text-base font-medium text-ink">
          Page not found.
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
          The page{" "}
          <code className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-xs text-ink">
            {pathname}
          </code>{" "}
          doesn't exist or may have been moved.
        </p>

        <div className="mt-7 flex justify-center">
          <m.a
            href="/"
            whileTap={{ scale: 0.96 }}
            className="inline-flex h-9 items-center gap-2 rounded-md border border-ink bg-ink px-4 text-sm font-medium text-bg transition-opacity hover:opacity-90"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Go to Homepage
          </m.a>
        </div>
      </m.div>
    </main>
  );
}

import { AnimatePresence, m } from "framer-motion";
import { Check } from "lucide-react";

interface ToastProps {
  message: string | null;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Toast({ message }: ToastProps) {
  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4"
    >
      <AnimatePresence>
        {message && (
          <m.div
            key={message}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-ink px-3.5 py-2 text-xs font-medium text-bg shadow-lg"
          >
            <Check className="h-3.5 w-3.5 text-status" aria-hidden="true" />
            <span>{message}</span>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

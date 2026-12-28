import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Check, Copy } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
  label?: string;
  variant?: "solid" | "subtle";
  onCopied?: (message: string) => void;
}

export function CopyEmailButton({
  email,
  label = "Copy email",
  variant = "subtle",
  onCopied,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    onCopied?.(`Copied ${email}`);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 2000);
  };

  const classes =
    variant === "solid"
      ? "bg-ink text-bg hover:opacity-90 border border-ink"
      : "bg-transparent text-ink border border-line hover:bg-surface";

  return (
    <m.button
      type="button"
      onClick={handleCopy}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.12 }}
      className={`inline-flex h-9 cursor-pointer items-center gap-2 rounded-md px-3.5 text-sm font-medium transition-colors ${classes}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <m.span
            key="copied"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.14 }}
            className="inline-flex"
          >
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
          </m.span>
        ) : (
          <m.span
            key="copy"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.14 }}
            className="inline-flex"
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          </m.span>
        )}
      </AnimatePresence>
      <span aria-live="polite">{copied ? "Copied" : label}</span>
    </m.button>
  );
}

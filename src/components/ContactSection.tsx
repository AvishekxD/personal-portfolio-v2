import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  m,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { Check, Copy, Mail } from "lucide-react";
import { SITE } from "../data/portfolio";
import { CopyEmailButton } from "./CopyEmailButton";

const EASE = [0.22, 1, 0.36, 1] as const;

interface ContactSectionProps {
  onCopied?: (message: string) => void;
}

export function ContactSection({ onCopied }: ContactSectionProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [canHover, setCanHover] = useState(false);
  const [boxCopied, setBoxCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  // #3 Subtle cursor spotlight echoing Hero
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);
  const smoothX = useSpring(mouseX, { stiffness: 260, damping: 32 });
  const smoothY = useSpring(mouseY, { stiffness: 260, damping: 32 });
  const opacity = useMotionValue(0);
  const smoothOpacity = useSpring(opacity, { stiffness: 220, damping: 30 });
  const mask = useMotionTemplate`radial-gradient(240px circle at ${smoothX}px ${smoothY}px, #000 0%, transparent 72%)`;

  useEffect(() => {
    setCanHover(window.matchMedia("(pointer: fine)").matches);
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!canHover || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
    opacity.set(1);
  };

  const handleLeave = () => {
    opacity.set(0);
  };

  const copyFromBox = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = SITE.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setBoxCopied(true);
    onCopied?.(`Copied ${SITE.email}`);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setBoxCopied(false), 1800);
  };

  return (
    <m.section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 py-6"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.3, ease: EASE }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="relative overflow-hidden rounded-xl border border-line bg-surface/40 p-5 sm:p-6"
      >
        {/* #3 Subtle dot-grid spotlight bookend */}
        {canHover && (
          <m.div
            aria-hidden="true"
            style={{
              opacity: smoothOpacity,
              maskImage: mask,
              WebkitMaskImage: mask,
            }}
            className="ambient-dots-bright pointer-events-none absolute inset-0"
          />
        )}

        <div className="relative z-10">
          {/* #5 Heading + quick response micro-line */}
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <h2
              id="contact-heading"
              className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted"
            >
              <span className="mr-2 opacity-50">08</span>Contact
            </h2>
            <span className="font-mono text-[11px] text-ink-muted">
              Typically replies within 24h
            </span>
          </div>

          <p className="text-lg font-semibold tracking-tight text-ink">
            Let's build something together.
          </p>
          <p className="mt-1.5 max-w-[54ch] text-sm leading-relaxed text-ink-secondary">
            Reach out about internships, full-time roles, freelance builds, or
            interesting open-source projects.
          </p>

          {/* #4 Click-the-email-box to copy */}
          <m.button
            type="button"
            onClick={copyFromBox}
            whileTap={{ scale: 0.98 }}
            title="Click to copy email address"
            className="mt-4 inline-flex max-w-full cursor-pointer items-center gap-2.5 rounded-md border border-line bg-bg px-3 py-2 text-left transition-colors hover:border-line-strong hover:bg-surface/60"
          >
            <span className="break-all font-mono text-xs text-ink sm:text-sm">
              {SITE.email}
            </span>
            <AnimatePresence mode="wait" initial={false}>
              {boxCopied ? (
                <m.span
                  key="check"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.14 }}
                  className="inline-flex shrink-0 text-status"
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
                  className="inline-flex shrink-0 text-ink-muted"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                </m.span>
              )}
            </AnimatePresence>
          </m.button>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <CopyEmailButton
              email={SITE.email}
              variant="solid"
              onCopied={onCopied}
            />
            <m.a
              href={`mailto:${SITE.email}`}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.12 }}
              className="inline-flex h-9 items-center gap-2 rounded-md border border-line bg-bg px-3.5 text-sm font-medium text-ink transition-colors hover:bg-surface"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              Email directly
            </m.a>
          </div>
        </div>
      </div>
    </m.section>
  );
}

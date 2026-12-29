import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  m,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { FileText } from "lucide-react";
import { SITE } from "../data/portfolio";
import { CopyEmailButton } from "./CopyEmailButton";

const EASE_EXPO = [0.16, 1, 0.36, 1] as const;
const FOCUS_PHRASES = [
  "web apps & APIs",
  "AI Chrome extensions",
  "clean React & TypeScript",
] as const;

interface HeroSectionProps {
  onCopied?: (message: string) => void;
}

const SOCIAL_ICONS = [
  {
    label: "GitHub",
    href: SITE.socials.github,
    icon: (
      <svg viewBox="0 0 24 24" className="h-[15px] w-[15px] fill-current" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: SITE.socials.linkedin,
    icon: (
      <svg viewBox="0 0 24 24" className="h-[15px] w-[15px] fill-current" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "X",
    href: SITE.socials.twitter,
    icon: (
      <svg viewBox="0 0 24 24" className="h-[14px] w-[14px] fill-current" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "LeetCode",
    href: SITE.socials.leetcode,
    icon: (
      <svg viewBox="0 0 24 24" className="h-[15px] w-[15px] fill-current" aria-hidden="true">
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
      </svg>
    ),
  },
];

export function HeroSection({ onCopied }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [canHover, setCanHover] = useState(false);
  const reduceMotion = useReducedMotion() ?? false;

  // #4 Cursor spotlight over dot grid (zero React re-renders)
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const smoothX = useSpring(mouseX, { stiffness: 260, damping: 32 });
  const smoothY = useSpring(mouseY, { stiffness: 260, damping: 32 });
  const spotlightOpacity = useMotionValue(0);
  const smoothOpacity = useSpring(spotlightOpacity, { stiffness: 220, damping: 30 });
  const spotlightMask = useMotionTemplate`radial-gradient(220px circle at ${smoothX}px ${smoothY}px, #000 0%, transparent 75%)`;

  // #6 Magnetic Resume button
  const magX = useMotionValue(0);
  const magY = useMotionValue(0);
  const smoothMagX = useSpring(magX, { stiffness: 320, damping: 24 });
  const smoothMagY = useSpring(magY, { stiffness: 320, damping: 24 });

  useEffect(() => {
    setCanHover(window.matchMedia("(pointer: fine)").matches);
  }, []);

  // #3 Vertical-roll focus phrase cycle (paused when reduced motion is preferred)
  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % FOCUS_PHRASES.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  const handleSectionMove = (event: React.MouseEvent<HTMLElement>) => {
    if (!canHover || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
    spotlightOpacity.set(1);
  };

  const handleSectionLeave = () => {
    spotlightOpacity.set(0);
  };

  const handleMagneticMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!canHover) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    magX.set(dx * 0.14);
    magY.set(dy * 0.22);
  };

  const handleMagneticLeave = () => {
    magX.set(0);
    magY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="intro-heading"
      onMouseMove={handleSectionMove}
      onMouseLeave={handleSectionLeave}
      className="relative w-full overflow-hidden pb-6 pt-10 sm:pt-14"
    >
      {/* Full-width ambient dot grid fading softly on all 4 sides */}
      <div
        aria-hidden="true"
        className="ambient-dots pointer-events-none absolute inset-0 -z-20 opacity-80"
      />

      {/* #4 Full-width interactive spotlight dot layer (faded on all sides) */}
      {canHover && (
        <div
          aria-hidden="true"
          className="ambient-dots-fade pointer-events-none absolute inset-0 -z-10"
        >
          <m.div
            style={{
              opacity: smoothOpacity,
              maskImage: spotlightMask,
              WebkitMaskImage: spotlightMask,
            }}
            className="ambient-dots-bright absolute inset-0"
          />
        </div>
      )}

      <div className="mx-auto max-w-[680px] px-5 sm:px-6">
        {/* Identity block (centered on mobile, left-aligned on sm+) */}
      <div className="flex flex-col items-center gap-3.5 text-center sm:flex-row sm:items-center sm:gap-4 sm:text-left">
        {/* #2 Double-ring portrait */}
        <m.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.45, ease: EASE_EXPO }}
          className="relative shrink-0 rounded-full p-[3px] ring-1 ring-line-strong/80"
        >
          <img
            src="/me.jpg"
            alt="Abhishek Meena"
            width={72}
            height={72}
            fetchPriority="high"
            className="h-[84px] w-[84px] rounded-full border border-line object-cover sm:h-[72px] sm:w-[72px]"
          />
        </m.div>

        <div className="min-w-0">
          {/* #5 Clip-mask name reveal */}
          <div className="overflow-hidden">
            <m.h1
              id="intro-heading"
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.5, ease: EASE_EXPO }}
              className="text-2xl font-semibold tracking-tight text-ink sm:text-2xl"
            >
              {SITE.name}
            </m.h1>
          </div>

          {/* #3 Quiet vertical-roll subtitle (easy to remove if you prefer static) */}
          <div className="mt-1 flex flex-wrap items-center justify-center gap-x-1.5 text-sm text-ink-secondary sm:mt-0.5 sm:justify-start">
            <span>Full-stack developer</span>
            <span aria-hidden="true" className="text-ink-muted">
              ·
            </span>
            <span className="relative inline-flex h-5 items-center overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <m.span
                  key={FOCUS_PHRASES[phraseIndex]}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.34, ease: EASE_EXPO }}
                  className="inline-block whitespace-nowrap text-ink-muted"
                >
                  {FOCUS_PHRASES[phraseIndex]}
                </m.span>
              </AnimatePresence>
            </span>
          </div>

          {/* #7 Breathing status dot */}
          <m.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.14 }}
            className="mt-1.5 inline-flex items-center justify-center gap-2 font-mono text-[11px] text-ink-muted sm:mt-1 sm:justify-start"
          >
            <span className="relative flex h-2 w-2 items-center justify-center" aria-hidden="true">
              <m.span
                animate={
                  reduceMotion
                    ? undefined
                    : { scale: [1, 2.3, 2.3], opacity: [0.65, 0, 0] }
                }
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeOut",
                  repeatDelay: 0.4,
                }}
                className="absolute inline-flex h-full w-full rounded-full bg-status"
              />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-status" />
            </span>
            {SITE.availability}
          </m.p>
        </div>
      </div>

      {/* #5 Clip-mask intro reveal */}
      <div className="mt-5 overflow-hidden sm:mt-6">
        <m.p
          initial={{ y: "40%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.12, ease: EASE_EXPO }}
          className="mx-auto max-w-[60ch] text-center text-[15px] leading-relaxed text-ink-secondary sm:mx-0 sm:text-left sm:text-base"
        >
          {SITE.intro}
        </m.p>
      </div>

      {/* Actions + #1 Compact icon-only social strip */}
      <m.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.2, ease: EASE_EXPO }}
        className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:justify-start"
      >
        {/* #6 Magnetic Resume button */}
        <m.a
          href={SITE.resumePdf}
          target="_blank"
          rel="noopener noreferrer"
          onMouseMove={handleMagneticMove}
          onMouseLeave={handleMagneticLeave}
          whileTap={{ scale: 0.96 }}
          style={{ x: smoothMagX, y: smoothMagY }}
          className="inline-flex h-9 items-center gap-2 rounded-md border border-ink bg-ink px-3.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
        >
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          Resume
        </m.a>

        <CopyEmailButton email={SITE.email} onCopied={onCopied} />

        <span
          aria-hidden="true"
          className="mx-0.5 hidden h-5 w-px bg-line sm:inline-block"
        />

        {/* #1 Social icon strip */}
        <ul className="flex items-center gap-1" aria-label="Social links">
          {SOCIAL_ICONS.map((social) => (
            <li key={social.label} className="group relative">
              <m.a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                whileTap={{ scale: 0.92 }}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-surface hover:text-ink"
              >
                {social.icon}
              </m.a>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded border border-line bg-bg px-1.5 py-0.5 font-mono text-[10px] text-ink-secondary opacity-0 shadow-xs transition-opacity duration-150 group-hover:opacity-100"
              >
                {social.label}
              </span>
            </li>
          ))}
        </ul>
        </m.div>
      </div>
    </section>
  );
}

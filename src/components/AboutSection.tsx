import { useRef } from "react";
import {
  m,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { SITE } from "../data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;

interface Segment {
  text: string;
  href?: string;
}

const ABOUT_SEGMENTS: Segment[] = [
  { text: "With a Master of Computer Applications (MCA) behind me, I focus on clean " },
  { text: "full-stack architecture", href: "#stack" },
  { text: ", " },
  { text: "thoughtful UI", href: "#work" },
  { text: ", and strong fundamentals in " },
  { text: "data structures and system design", href: "#activity" },
  {
    text: ". I enjoy taking ideas from a rough sketch to fast, reliable software people actually enjoy using.",
  },
];

interface RevealToken {
  word: string;
  href?: string;
}

const TOKENS: RevealToken[] = ABOUT_SEGMENTS.flatMap((segment) =>
  segment.text
    .split(" ")
    .filter((w) => w.length > 0)
    .map((word) => ({ word, href: segment.href })),
);

function ScrollWord({
  token,
  index,
  total,
  progress,
  tightAfter,
  reduceMotion,
}: {
  token: RevealToken;
  index: number;
  total: number;
  progress: MotionValue<number>;
  tightAfter: boolean;
  reduceMotion: boolean;
}) {
  const start = (index / total) * 0.72;
  const end = Math.min(start + 0.24, 1);
  const scrollOpacity = useTransform(progress, [start, end], [0.32, 1]);
  const opacity = reduceMotion ? 1 : scrollOpacity;
  const marginClass = tightAfter ? "" : "mr-[0.28em]";

  if (token.href) {
    return (
      <m.a
        href={token.href}
        style={{ opacity }}
        className={`${marginClass} inline-block text-ink underline decoration-line-strong decoration-[1.5px] underline-offset-[4px] transition-colors hover:decoration-ink`}
      >
        {token.word}
      </m.a>
    );
  }

  return (
    <m.span
      style={{ opacity }}
      className={`${marginClass} inline-block text-ink-secondary`}
    >
      {token.word}
    </m.span>
  );
}

export function AboutSection() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ["start 92%", "end 58%"],
  });

  return (
    <m.section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 py-6"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.3, ease: EASE }}
    >
      <h2
        id="about-heading"
        className="mb-3.5 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted"
      >
        <span className="mr-2 opacity-50">01</span>About
      </h2>

      {/* #1 Scroll-linked reading highlight + #3 Interactive phrase links */}
      <p
        ref={textRef}
        className="max-w-[62ch] text-[15px] leading-[1.7] sm:text-base"
      >
        {TOKENS.map((token, idx) => {
          const nextWord = TOKENS[idx + 1]?.word;
          const tightAfter = nextWord === "," || nextWord === ".";
          return (
            <ScrollWord
              key={`${idx}-${token.word}`}
              token={token}
              index={idx}
              total={TOKENS.length}
              progress={scrollYProgress}
              tightAfter={tightAfter}
              reduceMotion={reduceMotion}
            />
          );
        })}
      </p>

      {/* #2 Compact 3-point At a glance strip */}
      <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-line pt-4 sm:grid-cols-3 sm:gap-4">
        {SITE.atAGlance.map((item) => (
          <div key={item.label}>
            <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
              {item.label}
            </dt>
            <dd className="mt-0.5 text-sm font-medium text-ink">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* #4 Quiet Now line */}
      <p className="mt-4 inline-flex items-center gap-2 rounded-md border border-line bg-surface/50 px-3 py-1.5 text-xs text-ink-secondary">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-status"
        />
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
          Now
        </span>
        <span>{SITE.now}</span>
      </p>
    </m.section>
  );
}

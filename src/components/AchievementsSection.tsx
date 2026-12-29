import { useState } from "react";
import { m } from "framer-motion";
import { ACHIEVEMENTS } from "../data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;

export function AchievementsSection() {
  const [hoveredTitle, setHoveredTitle] = useState<string | null>(null);

  return (
    <m.section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="scroll-mt-20 py-6"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.3, ease: EASE }}
    >
      <h2
        id="achievements-heading"
        className="mb-3.5 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted"
      >
        <span className="mr-2 opacity-50">07</span>Achievements
      </h2>

      <ul
        onMouseLeave={() => setHoveredTitle(null)}
        className="border-y border-line"
      >
        {ACHIEVEMENTS.map((item, index) => {
          const isHovered = hoveredTitle === item.title;

          return (
            <m.li
              key={item.title}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.28,
                delay: index * 0.05,
                ease: EASE,
              }}
              onMouseEnter={() => setHoveredTitle(item.title)}
              className={`relative -mx-3 flex flex-col gap-1 rounded-lg px-3 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4 ${
                index > 0
                  ? "before:absolute before:inset-x-3 before:top-0 before:h-px before:bg-line"
                  : ""
              }`}
            >
              {isHovered && (
                <m.div
                  layoutId="achievement-row-hover"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  className="pointer-events-none absolute inset-0 rounded-lg bg-surface/75"
                />
              )}

              <div className="relative z-10 min-w-0">
                <p className="text-sm font-medium text-ink">{item.title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary">
                  {item.detail}
                </p>
              </div>
              {item.year && (
                <span
                  className={`relative z-10 shrink-0 font-mono text-[11px] tabular-nums transition-colors ${
                    isHovered ? "text-ink" : "text-ink-muted"
                  }`}
                >
                  {item.year}
                </span>
              )}
            </m.li>
          );
        })}
      </ul>
    </m.section>
  );
}

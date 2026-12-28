import { useMemo, useState } from "react";
import { m } from "framer-motion";
import { PROJECTS, STACK } from "../data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;

interface StackSectionProps {
  activeTech: string | null;
  onSelectTech: (tech: string) => void;
}

export function StackSection({ activeTech, onSelectTech }: StackSectionProps) {
  const [hoveredGroup, setHoveredGroup] = useState<string | null>(null);

  const projectCountsByTech = useMemo(() => {
    const map = new Map<string, number>();
    for (const project of PROJECTS) {
      for (const tech of project.tech) {
        map.set(tech, (map.get(tech) ?? 0) + 1);
      }
    }
    return map;
  }, []);

  return (
    <m.section
      id="stack"
      aria-labelledby="stack-heading"
      className="scroll-mt-20 py-6"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.3, ease: EASE }}
    >
      <div className="mb-3.5 flex items-baseline justify-between gap-2">
        <h2
          id="stack-heading"
          className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted"
        >
          <span className="mr-2 opacity-50">04</span>Stack
        </h2>
        <span className="font-mono text-[11px] text-ink-muted">
          Click highlighted tools to filter projects
        </span>
      </div>

      <dl
        onMouseLeave={() => setHoveredGroup(null)}
        className="border-y border-line"
      >
        {STACK.map((group, rowIndex) => {
          const isHovered = hoveredGroup === group.label;

          return (
            <div
              key={group.label}
              onMouseEnter={() => setHoveredGroup(group.label)}
              className={`relative -mx-2.5 grid gap-2 rounded-lg px-2.5 py-3.5 sm:grid-cols-[164px_1fr] sm:items-center sm:gap-4 ${
                rowIndex > 0
                  ? "before:absolute before:inset-x-2.5 before:top-0 before:h-px before:bg-line"
                  : ""
              }`}
            >
              {isHovered && (
                <m.div
                  layoutId="stack-row-hover"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  className="pointer-events-none absolute inset-0 rounded-lg bg-surface/65"
                />
              )}

              <dt
                className={`relative z-10 flex items-baseline gap-2 font-mono text-xs transition-colors ${
                  isHovered ? "text-ink" : "text-ink-muted"
                }`}
              >
                <span>{group.label}</span>
                <span className="text-[10px] tabular-nums opacity-55">
                  {group.items.length}
                </span>
              </dt>

              <dd className="relative z-10">
                <ul className="flex flex-wrap gap-1.5">
                  {group.items.map((item, itemIndex) => {
                    const count = projectCountsByTech.get(item) ?? 0;
                    const isFilterable = count > 0;
                    const isActive = activeTech === item;

                    return (
                      <m.li
                        key={item}
                        initial={{ opacity: 0, y: 6 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{
                          duration: 0.25,
                          delay: rowIndex * 0.06 + itemIndex * 0.025,
                          ease: EASE,
                        }}
                      >
                        {isFilterable ? (
                          <m.button
                            type="button"
                            whileTap={{ scale: 0.96 }}
                            onClick={() => onSelectTech(item)}
                            title={`Show ${count} ${
                              count === 1 ? "project" : "projects"
                            } using ${item}`}
                            className={`inline-flex cursor-pointer items-center gap-1 rounded-md border px-2.5 py-0.5 text-xs font-medium transition-colors ${
                              isActive
                                ? "border-ink bg-ink text-bg"
                                : "border-line bg-bg/85 text-ink hover:border-line-strong hover:bg-surface"
                            }`}
                          >
                            <span>{item}</span>
                            <span
                              className={`font-mono text-[10px] tabular-nums ${
                                isActive ? "text-bg/75" : "text-ink-muted"
                              }`}
                            >
                              {count}
                            </span>
                          </m.button>
                        ) : (
                          <span className="inline-flex rounded-md border border-line/70 bg-surface/60 px-2.5 py-0.5 text-xs text-ink-secondary">
                            {item}
                          </span>
                        )}
                      </m.li>
                    );
                  })}
                </ul>
              </dd>
            </div>
          );
        })}
      </dl>
    </m.section>
  );
}

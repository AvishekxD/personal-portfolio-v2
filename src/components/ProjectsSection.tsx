import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { PROJECTS, type ProjectCategory } from "../data/portfolio";

const CATEGORIES: ProjectCategory[] = ["All", "Web Apps", "Extensions"];
const EASE = [0.22, 1, 0.36, 1] as const;

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const visibleProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <m.section
      id="work"
      aria-labelledby="work-heading"
      className="scroll-mt-20 py-6"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.3, ease: EASE }}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <h2
          id="work-heading"
          className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted"
        >
          <span className="mr-2 opacity-50">03</span>Selected Work
        </h2>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="inline-flex items-center gap-1 rounded-md border border-line bg-surface/60 p-0.5"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <m.button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  setActiveCategory(category);
                  setExpandedId(null);
                }}
                className={`relative cursor-pointer rounded-[5px] px-2.5 py-1 text-xs font-medium transition-colors ${
                  isActive
                    ? "text-ink"
                    : "text-ink-muted hover:text-ink-secondary"
                }`}
              >
                {isActive && (
                  <m.span
                    layoutId="active-project-filter"
                    transition={{ type: "spring", stiffness: 460, damping: 36 }}
                    className="absolute inset-0 rounded-[5px] bg-bg shadow-xs ring-1 ring-line"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </m.button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <m.div
          key={activeCategory}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18, ease: EASE }}
          onMouseLeave={() => setHoveredId(null)}
          className="border-y border-line"
        >
          {visibleProjects.map((project, index) => {
            const isExpanded = expandedId === project.id;
            const isHovered = hoveredId === project.id;
            const detailsId = `project-details-${project.id}`;

            return (
              <article
                key={project.id}
                onMouseEnter={() => setHoveredId(project.id)}
                className={`relative -mx-3 rounded-lg px-3 py-4 transition-colors ${
                  index > 0 ? "before:absolute before:inset-x-3 before:top-0 before:h-px before:bg-line" : ""
                }`}
              >
                {/* Gliding row hover surface */}
                {isHovered && (
                  <m.div
                    layoutId="project-row-hover"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    className="pointer-events-none absolute inset-0 rounded-lg bg-surface/75"
                  />
                )}

                <div className="relative z-10">
                  <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between">
                    <div className="flex items-baseline gap-2.5">
                      <h3 className="text-base font-semibold tracking-tight text-ink">
                        {project.title}
                      </h3>
                      <span className="font-mono text-xs tabular-nums text-ink-muted">
                        {project.year} · {project.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-sm">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link inline-flex items-center gap-0.5 text-ink-secondary transition-colors hover:text-ink"
                        >
                          Live
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link inline-flex items-center gap-0.5 text-ink-secondary transition-colors hover:text-ink"
                        >
                          Code
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="mt-1.5 max-w-[60ch] text-sm leading-relaxed text-ink-secondary">
                    {project.summary}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <ul className="flex flex-wrap gap-1.5">
                      {project.tech.map((item) => (
                        <li
                          key={item}
                          className="rounded border border-line bg-bg/80 px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>

                    <m.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      aria-expanded={isExpanded}
                      aria-controls={detailsId}
                      onClick={() =>
                        setExpandedId((prev) =>
                          prev === project.id ? null : project.id,
                        )
                      }
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-ink-muted transition-colors hover:text-ink"
                    >
                      {isExpanded ? "Less" : "Details"}
                      <m.span
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.2, ease: EASE }}
                        className="inline-flex"
                      >
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      </m.span>
                    </m.button>
                  </div>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <m.div
                        id={detailsId}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <ul className="mt-3.5 space-y-1.5 border-l-2 border-line-strong pl-4 text-sm leading-relaxed text-ink-secondary">
                          {project.details.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
              </article>
            );
          })}
        </m.div>
      </AnimatePresence>
    </m.section>
  );
}

import { useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight, ChevronDown, X } from "lucide-react";
import { PROJECTS, type ProjectCategory } from "../data/portfolio";

const CATEGORIES: ProjectCategory[] = ["All", "Web Apps", "Extensions"];
const EASE = [0.22, 1, 0.36, 1] as const;
const EASE_EXPO = [0.16, 1, 0.36, 1] as const;

interface ProjectsSectionProps {
  activeTech: string | null;
  onActiveTechChange: (tech: string | null) => void;
}

export function ProjectsSection({
  activeTech,
  onActiveTechChange,
}: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // #2 Category counts
  const categoryCounts = useMemo<Record<ProjectCategory, number>>(
    () => ({
      All: PROJECTS.length,
      "Web Apps": PROJECTS.filter((p) => p.category === "Web Apps").length,
      Extensions: PROJECTS.filter((p) => p.category === "Extensions").length,
    }),
    [],
  );

  const visibleProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesCategory =
        activeCategory === "All" || project.category === activeCategory;
      const matchesTech = !activeTech || project.tech.includes(activeTech);
      return matchesCategory && matchesTech;
    });
  }, [activeCategory, activeTech]);

  const filterKey = `${activeCategory}::${activeTech ?? "none"}`;

  const toggleExpanded = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const handleTechClick = (tech: string) => {
    onActiveTechChange(activeTech === tech ? null : tech);
    setExpandedId(null);
  };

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
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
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
                  onActiveTechChange(null);
                  setExpandedId(null);
                }}
                className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-[5px] px-2.5 py-1 text-xs font-medium transition-colors ${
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
                <span
                  className={`relative z-10 font-mono text-[10px] tabular-nums ${
                    isActive ? "text-ink-muted" : "opacity-60"
                  }`}
                >
                  {categoryCounts[category]}
                </span>
              </m.button>
            );
          })}
        </div>
      </div>

      {/* #5 Active tech filter chip */}
      <AnimatePresence initial={false}>
        {activeTech && (
          <m.div
            initial={{ opacity: 0, height: 0, marginBottom: 0 }}
            animate={{ opacity: 1, height: "auto", marginBottom: 12 }}
            exit={{ opacity: 0, height: 0, marginBottom: 0 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="flex items-center gap-2 text-xs text-ink-muted">
              <span>Filtered by</span>
              <button
                type="button"
                onClick={() => onActiveTechChange(null)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-line-strong bg-surface px-2 py-0.5 font-mono text-[11px] text-ink transition-colors hover:bg-surface-hover"
              >
                {activeTech}
                <X className="h-3 w-3 text-ink-muted" aria-hidden="true" />
              </button>
              <span className="font-mono text-[11px] tabular-nums">
                ({visibleProjects.length})
              </span>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait" initial={false}>
        <m.div
          key={filterKey}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: EASE }}
          onMouseLeave={() => setHoveredId(null)}
          className="border-y border-line"
        >
          {visibleProjects.length === 0 ? (
            <div className="flex flex-wrap items-center justify-between gap-2 py-6 text-sm text-ink-muted">
              <span>No projects match {activeTech} in {activeCategory}.</span>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("All");
                  onActiveTechChange(null);
                }}
                className="cursor-pointer font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
              >
                Reset filters
              </button>
            </div>
          ) : (
            visibleProjects.map((project, index) => {
              const isExpanded = expandedId === project.id;
              const isHovered = hoveredId === project.id;
              const detailsId = `project-details-${project.id}`;
              const displayIndex = String(index + 1).padStart(2, "0");

              return (
                <m.article
                  key={project.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.28,
                    delay: index * 0.045,
                    ease: EASE_EXPO,
                  }}
                  onMouseEnter={() => setHoveredId(project.id)}
                  className={`relative -mx-3 rounded-lg px-3 py-4 transition-colors ${
                    index > 0
                      ? "before:absolute before:inset-x-3 before:top-0 before:h-px before:bg-line"
                      : ""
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

                  <div className="relative z-10 grid sm:grid-cols-[26px_1fr] sm:gap-2">
                    {/* #3 Subtle editorial index number */}
                    <span
                      aria-hidden="true"
                      className={`hidden pt-[3px] font-mono text-[11px] tabular-nums transition-colors sm:block ${
                        isHovered || isExpanded ? "text-ink" : "text-ink-muted/60"
                      }`}
                    >
                      {displayIndex}
                    </span>

                    <div className="min-w-0">
                      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between">
                        {/* #4 Clickable row title to toggle Details */}
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-controls={detailsId}
                          onClick={() => toggleExpanded(project.id)}
                          className="group/title flex cursor-pointer flex-wrap items-baseline gap-2.5 text-left"
                        >
                          <h3 className="text-base font-semibold tracking-tight text-ink transition-opacity group-hover/title:opacity-80">
                            {project.title}
                          </h3>
                          <span className="font-mono text-xs tabular-nums text-ink-muted">
                            {project.year} · {project.category}
                          </span>
                        </button>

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
                        {/* #5 Cross-linked clickable tech pills */}
                        <ul className="flex flex-wrap gap-1.5">
                          {project.tech.map((item) => {
                            const isTechActive = activeTech === item;
                            return (
                              <li key={item}>
                                <button
                                  type="button"
                                  onClick={() => handleTechClick(item)}
                                  title={`Filter by ${item}`}
                                  className={`cursor-pointer rounded border px-2 py-0.5 font-mono text-[11px] transition-colors ${
                                    isTechActive
                                      ? "border-ink bg-ink text-bg"
                                      : "border-line bg-bg/80 text-ink-secondary hover:border-line-strong hover:text-ink"
                                  }`}
                                >
                                  {item}
                                </button>
                              </li>
                            );
                          })}
                        </ul>

                        <m.button
                          type="button"
                          whileTap={{ scale: 0.96 }}
                          aria-expanded={isExpanded}
                          aria-controls={detailsId}
                          onClick={() => toggleExpanded(project.id)}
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
                  </div>
                </m.article>
              );
            })
          )}
        </m.div>
      </AnimatePresence>
    </m.section>
  );
}

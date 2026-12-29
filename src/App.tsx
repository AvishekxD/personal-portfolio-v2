import { useCallback, useEffect, useRef, useState } from "react";
import { LazyMotion, MotionConfig, domMax, m } from "framer-motion";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { AboutSection } from "./components/AboutSection";
import { AchievementsSection } from "./components/AchievementsSection";
import { CommandPalette } from "./components/CommandPalette";
import { ContactSection } from "./components/ContactSection";
import { EducationSection } from "./components/EducationSection";
import { GithubGraph } from "./components/GithubGraph";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { LiveClock } from "./components/LiveClock";
import { NotFoundPage } from "./components/NotFoundPage";
import { ProjectsSection } from "./components/ProjectsSection";
import { StackSection } from "./components/StackSection";
import { Toast } from "./components/Toast";
import { SITE, SIDE_SKILLS } from "./data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;

export function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeTech, setActiveTech] = useState<string | null>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const handleSelectTechFromStack = useCallback((tech: string) => {
    setActiveTech((prev) => (prev === tech ? null : tech));
    document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const pathname =
    typeof window !== "undefined" ? window.location.pathname : "/";
  const isNotFound = pathname !== "/" && pathname !== "/index.html";

  if (isNotFound) {
    return (
      <MotionConfig reducedMotion="user">
        <LazyMotion features={domMax} strict>
          <NotFoundPage pathname={pathname} />
        </LazyMotion>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domMax} strict>
        <div id="top" className="relative min-h-screen bg-bg text-ink">
          <Header onOpenPalette={() => setPaletteOpen(true)} />
          <CommandPalette
            open={paletteOpen}
            onOpenChange={setPaletteOpen}
            onCopied={showToast}
          />
          <Toast message={toastMessage} />

          <main id="main" className="relative z-10 pb-12">
            {/* Hero (full-bleed background dots, centered 680px content) */}
            <HeroSection onCopied={showToast} />

            <div className="mx-auto max-w-[680px] px-5 sm:px-6">

            {/* About */}
            <AboutSection />

            {/* Education + Profiles */}
            <EducationSection />

            {/* Projects */}
            <ProjectsSection
              activeTech={activeTech}
              onActiveTechChange={setActiveTech}
            />

            {/* Stack */}
            <StackSection
              activeTech={activeTech}
              onSelectTech={handleSelectTechFromStack}
            />

            {/* GitHub Activity */}
            <GithubGraph />

            {/* Side Skills */}
            <m.section
              id="side-skills"
              aria-labelledby="side-skills-heading"
              className="scroll-mt-20 py-6"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <h2
                id="side-skills-heading"
                className="mb-3.5 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted"
              >
                <span className="mr-2 opacity-50">06</span>Side Skills
              </h2>

              {/* #1 Inline hover spotlight focus */}
              <p
                onMouseLeave={() => setHoveredSkill(null)}
                className="flex flex-wrap items-center gap-y-1 text-sm leading-relaxed text-ink-secondary"
              >
                {SIDE_SKILLS.map((skill, idx) => {
                  const isActive = hoveredSkill === skill;
                  const isDimmed = hoveredSkill !== null && !isActive;
                  return (
                    <span key={skill} className="inline-flex items-center">
                      <span
                        onMouseEnter={() => setHoveredSkill(skill)}
                        className={`cursor-default transition-all duration-150 ${
                          isActive
                            ? "text-ink"
                            : isDimmed
                              ? "opacity-40"
                              : "text-ink-secondary"
                        }`}
                      >
                        {skill}
                      </span>
                      {idx < SIDE_SKILLS.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="mx-2 text-ink-muted/50"
                        >
                          ·
                        </span>
                      )}
                    </span>
                  );
                })}
              </p>
            </m.section>

            {/* Achievements */}
            <AchievementsSection />

            {/* Contact */}
            <ContactSection onCopied={showToast} />
            </div>
          </main>

          <footer className="border-t border-line">
            <div className="mx-auto flex max-w-[680px] flex-wrap items-center justify-between gap-4 px-5 py-6 text-xs text-ink-muted sm:px-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <p>© {new Date().getFullYear()} {SITE.name}</p>
                <span aria-hidden="true" className="opacity-40">·</span>
                <LiveClock />
              </div>

              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setPaletteOpen(true)}
                  className="hidden cursor-pointer font-mono text-[11px] text-ink-muted transition-colors hover:text-ink sm:inline-flex"
                  title="Open command palette (Ctrl+K)"
                >
                  ⌘K
                </button>
                <a
                  href={SITE.portfolioV1Url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-0.5 transition-colors hover:text-ink"
                >
                  v1 archive
                  <ArrowUpRight
                    className="h-3 w-3 transition-transform duration-150 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="#top"
                  className="group/link inline-flex items-center gap-1 transition-colors hover:text-ink"
                >
                  <ArrowUp
                    className="h-3 w-3 transition-transform duration-150 group-hover/link:-translate-y-0.5"
                    aria-hidden="true"
                  />
                  Top
                </a>
              </div>
            </div>
          </footer>
        </div>
      </LazyMotion>
    </MotionConfig>
  );
}

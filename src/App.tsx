import { useCallback, useEffect, useRef, useState } from "react";
import { LazyMotion, MotionConfig, domMax, m } from "framer-motion";
import { ArrowUp, ArrowUpRight, FileText, Mail } from "lucide-react";
import { CommandPalette } from "./components/CommandPalette";
import { CopyEmailButton } from "./components/CopyEmailButton";
import { GithubGraph } from "./components/GithubGraph";
import { Header } from "./components/Header";
import { LiveClock } from "./components/LiveClock";
import { ProjectsSection } from "./components/ProjectsSection";
import { Toast } from "./components/Toast";
import { SITE, SIDE_SKILLS, STACK } from "./data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;

const SOCIAL_LINKS = [
  { label: "GitHub", href: SITE.socials.github },
  { label: "LinkedIn", href: SITE.socials.linkedin },
  { label: "X", href: SITE.socials.twitter },
  { label: "LeetCode", href: SITE.socials.leetcode },
];

export function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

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

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domMax} strict>
        <div id="top" className="relative min-h-screen bg-bg text-ink">
          {/* Subtle masked dot-grid texture behind the top fold */}
          <div
            aria-hidden="true"
            className="ambient-dots pointer-events-none absolute inset-x-0 top-0 h-[340px] opacity-60"
          />

          <Header onOpenPalette={() => setPaletteOpen(true)} />
          <CommandPalette
            open={paletteOpen}
            onOpenChange={setPaletteOpen}
            onCopied={showToast}
          />
          <Toast message={toastMessage} />

          <main
            id="main"
            className="relative z-10 mx-auto max-w-[680px] px-5 pb-12 pt-10 sm:px-6 sm:pt-14"
          >
            {/* Hero */}
            <m.section
              aria-labelledby="intro-heading"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.055 },
                },
              }}
              className="pb-6"
            >
              <m.div
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.32, ease: EASE },
                  },
                }}
                className="flex items-center gap-4"
              >
                <img
                  src="/me.jpg"
                  alt="Abhishek Meena"
                  width={72}
                  height={72}
                  fetchPriority="high"
                  className="h-[68px] w-[68px] shrink-0 rounded-full border border-line object-cover sm:h-[72px] sm:w-[72px]"
                />
                <div className="min-w-0">
                  <h1
                    id="intro-heading"
                    className="text-xl font-semibold tracking-tight text-ink sm:text-2xl"
                  >
                    {SITE.name}
                  </h1>
                  <p className="mt-0.5 text-sm text-ink-secondary">
                    {SITE.role}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-muted">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-status"
                      aria-hidden="true"
                    />
                    {SITE.availability}
                  </p>
                </div>
              </m.div>

              <m.p
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.32, ease: EASE },
                  },
                }}
                className="mt-6 max-w-[60ch] text-[15px] leading-relaxed text-ink-secondary sm:text-base"
              >
                {SITE.intro}
              </m.p>

              <m.div
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.32, ease: EASE },
                  },
                }}
                className="mt-6 flex flex-wrap items-center gap-2.5"
              >
                <m.a
                  href={SITE.resumePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.12 }}
                  className="inline-flex h-9 items-center gap-2 rounded-md border border-ink bg-ink px-3.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  Resume
                </m.a>

                <CopyEmailButton email={SITE.email} onCopied={showToast} />

                <a
                  href={SITE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex h-9 items-center gap-1 rounded-md px-2.5 text-sm text-ink-secondary transition-colors hover:bg-surface hover:text-ink"
                >
                  GitHub
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </m.div>
            </m.section>

            {/* About */}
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

              <p className="max-w-[62ch] text-[15px] leading-relaxed text-ink-secondary">
                {SITE.about}
              </p>
            </m.section>

            {/* Education + Profiles */}
            <m.section
              id="education"
              aria-labelledby="education-profiles-heading"
              className="scroll-mt-20 py-6"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <h2
                id="education-profiles-heading"
                className="sr-only"
              >
                Education and Profiles
              </h2>

              <div className="grid gap-6 border-y border-line py-6 sm:grid-cols-2">
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                    <span className="mr-2 opacity-50">02</span>Education
                  </h3>
                  <p className="mt-2.5 text-sm font-medium text-ink">
                    {SITE.education.degree}
                  </p>
                  <p className="mt-0.5 text-sm text-ink-secondary">
                    {SITE.education.institution} ·{" "}
                    <span className="font-mono text-xs tabular-nums text-ink-muted">
                      {SITE.education.period}
                    </span>
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {SITE.education.focus}
                  </p>
                </div>

                <div>
                  <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                    Profiles
                  </h3>
                  <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
                    {SOCIAL_LINKS.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link inline-flex items-center gap-0.5 text-ink-secondary transition-colors hover:text-ink"
                        >
                          {link.label}
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </m.section>

            {/* Projects */}
            <ProjectsSection />

            {/* Stack */}
            <m.section
              id="stack"
              aria-labelledby="stack-heading"
              className="scroll-mt-20 py-6"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <h2
                id="stack-heading"
                className="mb-3.5 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted"
              >
                <span className="mr-2 opacity-50">04</span>Stack
              </h2>

              <dl className="divide-y divide-line border-y border-line">
                {STACK.map((group) => (
                  <div
                    key={group.label}
                    className="grid gap-2 py-3.5 sm:grid-cols-[150px_1fr] sm:items-center sm:gap-4"
                  >
                    <dt className="font-mono text-xs text-ink-muted">
                      {group.label}
                    </dt>
                    <dd>
                      <ul className="flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className="rounded-md border border-line bg-surface/80 px-2.5 py-0.5 text-xs font-medium text-ink transition-colors hover:border-line-strong"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ))}
              </dl>
            </m.section>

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

              <p className="text-sm leading-relaxed text-ink-secondary">
                {SIDE_SKILLS.join(" · ")}
              </p>
            </m.section>

            {/* Contact */}
            <m.section
              id="contact"
              aria-labelledby="contact-heading"
              className="scroll-mt-20 py-6"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <div className="rounded-xl border border-line bg-surface/40 p-5 sm:p-6">
                <h2
                  id="contact-heading"
                  className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted"
                >
                  <span className="mr-2 opacity-50">07</span>Contact
                </h2>

                <p className="text-lg font-semibold tracking-tight text-ink">
                  Let's build something together.
                </p>
                <p className="mt-1.5 max-w-[54ch] text-sm leading-relaxed text-ink-secondary">
                  Reach out about internships, full-time roles, freelance builds,
                  or interesting open-source projects.
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2 rounded-md border border-line bg-bg px-3 py-2 w-fit max-w-full">
                  <span className="break-all font-mono text-xs text-ink sm:text-sm">
                    {SITE.email}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <CopyEmailButton
                    email={SITE.email}
                    variant="solid"
                    onCopied={showToast}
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
            </m.section>
          </main>

          <footer className="border-t border-line">
            <div className="mx-auto flex max-w-[680px] flex-wrap items-center justify-between gap-4 px-5 py-6 text-xs text-ink-muted sm:px-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <p>© {new Date().getFullYear()} {SITE.name}</p>
                <span aria-hidden="true" className="opacity-40">·</span>
                <LiveClock />
              </div>

              <div className="flex items-center gap-4">
                <a
                  href={SITE.portfolioV1Url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 transition-colors hover:text-ink"
                >
                  v1 archive
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href="#top"
                  className="inline-flex items-center gap-1 transition-colors hover:text-ink"
                >
                  <ArrowUp className="h-3 w-3" aria-hidden="true" />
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

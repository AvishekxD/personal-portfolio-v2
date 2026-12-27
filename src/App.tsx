import { LazyMotion, MotionConfig, domMax, m } from "framer-motion";
import { ArrowUp, ArrowUpRight, FileText, Mail } from "lucide-react";
import { Header } from "./components/Header";
import { CopyEmailButton } from "./components/CopyEmailButton";
import { ProjectsSection } from "./components/ProjectsSection";
import { SITE, STACK } from "./data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;

const SOCIAL_LINKS = [
  { label: "GitHub", href: SITE.socials.github },
  { label: "LinkedIn", href: SITE.socials.linkedin },
  { label: "X", href: SITE.socials.twitter },
  { label: "LeetCode", href: SITE.socials.leetcode },
];

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domMax} strict>
        <div id="top" className="min-h-screen bg-bg text-ink">
          <Header />

          <main
            id="main"
            className="mx-auto max-w-[680px] px-5 pb-20 pt-14 sm:px-6 sm:pt-20"
          >
            {/* Hero */}
            <m.section
              aria-labelledby="intro-heading"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="pb-12"
            >
              <div className="flex items-center gap-4">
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
              </div>

              <p className="mt-6 max-w-[60ch] text-[15px] leading-relaxed text-ink-secondary sm:text-base">
                {SITE.intro}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <a
                  href={SITE.resumePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-2 rounded-md border border-ink bg-ink px-3.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  Resume
                </a>

                <CopyEmailButton email={SITE.email} />

                <a
                  href={SITE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1 rounded-md px-2.5 text-sm text-ink-secondary transition-colors hover:bg-surface hover:text-ink"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </m.section>

            {/* Selected Work */}
            <ProjectsSection />

            {/* About & Education */}
            <m.section
              id="about"
              aria-labelledby="about-heading"
              className="scroll-mt-20 py-12"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <h2
                id="about-heading"
                className="mb-5 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted"
              >
                About
              </h2>

              <p className="max-w-[62ch] text-[15px] leading-relaxed text-ink-secondary">
                {SITE.about}
              </p>

              <div className="mt-8 grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                    Education
                  </h3>
                  <p className="mt-2 text-sm font-medium text-ink">
                    {SITE.education.degree}
                  </p>
                  <p className="mt-0.5 text-sm text-ink-secondary">
                    {SITE.education.status} · {SITE.education.focus}
                  </p>
                </div>

                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                    Profiles
                  </h3>
                  <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
                    {SOCIAL_LINKS.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-ink-secondary transition-colors hover:text-ink"
                        >
                          {link.label}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </m.section>

            {/* Stack */}
            <m.section
              aria-labelledby="stack-heading"
              className="py-12"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <h2
                id="stack-heading"
                className="mb-5 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted"
              >
                Stack
              </h2>

              <dl className="divide-y divide-line border-y border-line">
                {STACK.map((group) => (
                  <div
                    key={group.label}
                    className="grid gap-1.5 py-3.5 sm:grid-cols-[150px_1fr] sm:items-baseline sm:gap-4"
                  >
                    <dt className="font-mono text-xs text-ink-muted">
                      {group.label}
                    </dt>
                    <dd className="text-sm leading-relaxed text-ink-secondary">
                      {group.items.join(" · ")}
                    </dd>
                  </div>
                ))}
              </dl>
            </m.section>

            {/* Contact */}
            <m.section
              id="contact"
              aria-labelledby="contact-heading"
              className="scroll-mt-20 py-12"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <h2
                id="contact-heading"
                className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted"
              >
                Contact
              </h2>

              <p className="text-lg font-semibold tracking-tight text-ink">
                Let's build something together.
              </p>
              <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-ink-secondary">
                Reach out about internships, full-time roles, freelance builds,
                or interesting open-source projects.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <CopyEmailButton email={SITE.email} variant="solid" />
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex h-9 items-center gap-2 rounded-md border border-line px-3.5 text-sm font-medium text-ink transition-colors hover:bg-surface"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Email directly
                </a>
              </div>
            </m.section>
          </main>

          <footer className="border-t border-line">
            <div className="mx-auto flex max-w-[680px] flex-wrap items-center justify-between gap-4 px-5 py-6 text-xs text-ink-muted sm:px-6">
              <p>© {new Date().getFullYear()} {SITE.name}</p>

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

import { useState } from "react";
import { m } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "../data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;

const PROFILE_ROWS = [
  { label: "GitHub", handle: "@AvishekxD", href: SITE.socials.github },
  { label: "LinkedIn", handle: "/in/avishek-meena", href: SITE.socials.linkedin },
  { label: "X", handle: "@Avishekk_", href: SITE.socials.twitter },
  { label: "LeetCode", handle: "@AvishekxD", href: SITE.socials.leetcode },
];

export function EducationSection() {
  const [hoveredProfile, setHoveredProfile] = useState<string | null>(null);

  return (
    <m.section
      id="education"
      aria-labelledby="education-profiles-heading"
      className="scroll-mt-20 py-6"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.3, ease: EASE }}
    >
      <h2 id="education-profiles-heading" className="sr-only">
        Education and Profiles
      </h2>

      <div className="grid gap-6 border-y border-line py-5 sm:grid-cols-2 sm:gap-8">
        {/* #1 Education with animated vertical timeline rail */}
        <div>
          <h3 className="mb-3.5 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
            <span className="mr-2 opacity-50">02</span>Education
          </h3>

          <div className="relative pl-5">
            <m.span
              aria-hidden="true"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55, ease: EASE }}
              className="absolute bottom-1 left-[3px] top-1.5 w-px origin-top bg-line-strong"
            />

            <ul className="space-y-5">
              {SITE.education.map((edu, index) => (
                <li key={edu.degree} className="relative">
                  <m.span
                    aria-hidden="true"
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.3,
                      delay: 0.1 + index * 0.1,
                      ease: EASE,
                    }}
                    className={`absolute -left-5 top-[5px] h-[7px] w-[7px] rounded-full ring-[3px] ring-bg ${
                      index === 0 ? "bg-ink" : "bg-ink-muted"
                    }`}
                  />

                  <p className="font-mono text-[11px] tabular-nums text-ink-muted">
                    {edu.period}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-ink">
                    {edu.degree}
                  </p>
                  <p className="mt-0.5 text-sm text-ink-secondary">
                    {edu.institution}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {edu.focus}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* #2 Interactive profile rows with gliding hover highlight */}
        <div>
          <h3 className="mb-2.5 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
            Profiles
          </h3>

          <ul
            onMouseLeave={() => setHoveredProfile(null)}
            className="-mx-2.5 flex flex-col"
          >
            {PROFILE_ROWS.map((profile) => {
              const isHovered = hoveredProfile === profile.label;
              return (
                <li
                  key={profile.label}
                  onMouseEnter={() => setHoveredProfile(profile.label)}
                  className="relative"
                >
                  {isHovered && (
                    <m.div
                      layoutId="profile-row-hover"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 36,
                      }}
                      className="pointer-events-none absolute inset-0 rounded-md bg-surface/80"
                    />
                  )}
                  <a
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link relative z-10 flex items-center justify-between rounded-md px-2.5 py-2 text-sm"
                  >
                    <span className="font-medium text-ink">{profile.label}</span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted transition-colors group-hover/link:text-ink-secondary">
                      {profile.handle}
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </m.section>
  );
}

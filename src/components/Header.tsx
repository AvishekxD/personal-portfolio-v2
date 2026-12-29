import { useEffect, useState } from "react";
import { m, useScroll, useSpring } from "framer-motion";
import { Search } from "lucide-react";
import { SITE } from "../data/portfolio";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { id: "about", href: "#about", label: "About" },
  { id: "work", href: "#work", label: "Projects" },
  { id: "contact", href: "#contact", label: "Contact" },
];

interface HeaderProps {
  onOpenPalette: () => void;
}

export function Header({ onOpenPalette }: HeaderProps) {
  const [activeId, setActiveId] = useState<string>("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 34,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.id),
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));

    const clearAtTop = () => {
      if (window.scrollY < 140) setActiveId("");
    };
    window.addEventListener("scroll", clearAtTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", clearAtTop);
    };
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-bg"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[680px] items-center justify-between px-5 sm:px-6">
          <a
            href="#top"
            className="font-mono text-sm font-bold tracking-tight text-ink transition-opacity hover:opacity-75"
          >
            {SITE.handle}
          </a>

          <nav aria-label="Primary" className="flex items-center gap-3 sm:gap-5">
            <ul className="flex items-center gap-3 text-sm sm:gap-5">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setActiveId(link.id)}
                      className={`relative py-1 transition-colors ${
                        isActive
                          ? "text-ink"
                          : "text-ink-secondary hover:text-ink"
                      }`}
                    >
                      {link.label}
                      {isActive && (
                        <m.span
                          layoutId="active-nav-underline"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 36,
                          }}
                          className="absolute inset-x-0 -bottom-[17px] h-[1.5px] bg-ink"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenPalette}
                aria-label="Open command palette"
                title="Command palette (Ctrl+K)"
                className="hidden h-8 cursor-pointer items-center gap-1.5 rounded-md border border-line px-2 font-mono text-[11px] text-ink-muted transition-colors hover:bg-surface hover:text-ink sm:inline-flex"
              >
                <Search className="h-3.5 w-3.5" aria-hidden="true" />
                <span>⌘K</span>
              </button>
              <ThemeToggle />
            </div>
          </nav>
        </div>

        {/* Hairline scroll-progress bar */}
        <m.div
          aria-hidden="true"
          style={{ scaleX: progress }}
          className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[1px] origin-left bg-ink/40"
        />
      </header>
    </>
  );
}
